/**
 * Servicio de Inteligencia Artificial
 * Análisis de documentos usando Google Generative AI (Gemini) - Gratis
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import { prisma } from '@/lib/db/prisma';
import { UserRole } from '@prisma/client';

// Inicializar Gemini con API key (usar variable de entorno)
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('GEMINI_API_KEY no está configurada. AI features estarán limitadas.');
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }) : null;

export interface AIAnalysisInput {
  documentContent: string;
  clientId?: string;
  analysisType?: 'general' | 'risks' | 'recommendations' | 'summary';
  userRole?: UserRole;
}

export interface AIRecommendation {
  category: string;
  priority: 'ALTA' | 'MEDIA' | 'BAJA';
  description: string;
  suggestedAction: string;
  expectedImpact: string;
}

export interface AIAnalysisResult {
  summary: string;
  keyPoints: string[];
  risks: Array<{
    description: string;
    severity: 'CRÍTICO' | 'ALTO' | 'MEDIO' | 'BAJO';
    recommendation: string;
  }>;
  recommendations: AIRecommendation[];
  sentiment: 'POSITIVO' | 'NEUTRAL' | 'NEGATIVO';
  confidenceScore: number;
  generatedAt: Date;
}

export class AIService {
  /**
   * Analizar documento con IA
   */
  static async analyzeDocument(input: AIAnalysisInput): Promise<AIAnalysisResult> {
    if (!model) {
      throw new Error('Servicio de IA no configurado. Configura GEMINI_API_KEY.');
    }

    try {
      const prompt = this.buildAnalysisPrompt(input);

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      const analysis = this.parseJSONResponse(responseText);
      const analysis = JSON.parse(jsonMatch[0]);

      return {
        summary: analysis.summary || '',
        keyPoints: analysis.keyPoints || [],
        risks: analysis.risks || [],
        recommendations: analysis.recommendations || [],
        sentiment: analysis.sentiment || 'NEUTRAL',
        confidenceScore: analysis.confidenceScore || 0.8,
        generatedAt: new Date(),
      };
    } catch (error) {
      console.error('Error en análisis de IA:', error);
      throw new Error(`Error al analizar documento: ${error instanceof Error ? error.message : 'Desconocido'}`);
    }
  }

  /**
   * Generar recomendaciones personalizadas por rol
   */
  static async generateRoleBasedRecommendations(
    documentContent: string,
    userRole: UserRole,
    clientId?: string
  ): Promise<AIRecommendation[]> {
    if (!model) {
      throw new Error('Servicio de IA no configurado');
    }

    try {
      const rolePrompts: Record<UserRole, string> = {
        JEFE: 'estratégicas y de alto nivel',
        SECRETARIA: 'orientadas a comunicación, organización y seguimiento',
        ASISTENTE: 'operativas y de ejecución',
        DOMICILIARIO: 'logísticas para entregas y coordinación de tiempos',
        ADMIN: 'de control, cumplimiento y optimización del sistema',
      };

      const roleContext = rolePrompts[userRole] || 'generales';
      const clientContext = clientId
        ? `Contexto adicional: el análisis está relacionado con el cliente ${clientId}.`
        : '';

      const prompt = `
Analiza el siguiente documento de negocio y proporciona SOLO recomendaciones ${roleContext} en formato JSON válido.
${clientContext}

Documento:
${documentContent.substring(0, 3000)}

Responde ÚNICAMENTE con este formato JSON (sin explicaciones adicionales):
{
  "recommendations": [
    {
      "category": "categoria_recomendacion",
      "priority": "ALTA|MEDIA|BAJA",
      "description": "descripción clara",
      "suggestedAction": "acción específica a tomar",
      "expectedImpact": "impacto esperado"
    }
  ]
}`;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      const parsed = this.parseJSONResponse(responseText);
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed.recommendations || [];
    } catch (error) {
      console.error('Error generando recomendaciones:', error);
      throw new Error('Error generando recomendaciones');
    }
  }

  /**
   * Analizar riesgos empresariales
   */
  static async analyzeBusinessRisks(documentContent: string): Promise<Array<{
    description: string;
    severity: 'CRÍTICO' | 'ALTO' | 'MEDIO' | 'BAJO';
    recommendation: string;
  }>> {
    if (!model) {
      throw new Error('Servicio de IA no configurado');
    }

    try {
      const prompt = `
Analiza los RIESGOS EMPRESARIALES en el siguiente documento y responde SOLO en formato JSON.

Documento:
${documentContent.substring(0, 3000)}

Responde ÚNICAMENTE con este formato JSON (sin explicaciones):
{
  "risks": [
    {
      "description": "descripción del riesgo",
      "severity": "CRÍTICO|ALTO|MEDIO|BAJO",
      "recommendation": "cómo mitigar o evitar el riesgo"
    }
  ]
}`;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      const parsed = this.parseJSONResponse(responseText);
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed.risks || [];
    } catch (error) {
      console.error('Error analizando riesgos:', error);
      return [];
    }
  }

  /**
   * Extraer resumen ejecutivo
   */
  static async extractExecutiveSummary(documentContent: string): Promise<string> {
    if (!model) {
      throw new Error('Servicio de IA no configurado');
    }

    try {
      const prompt = `
Resume el siguiente documento en máximo 200 palabras, de forma clara y concisa para ejecutivos.

Documento:
${documentContent.substring(0, 3000)}

Responde SOLO con el resumen, sin introducción ni formato adicional.`;

      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error('Error extrayendo resumen:', error);
      throw new Error('Error extrayendo resumen');
    }
  }

  /**
   * Guardar análisis en base de datos
   */
  static async saveAnalysis(
    documentId: string,
    analysis: AIAnalysisResult,
    userRole: UserRole,
    documentTitle?: string
  ) {
    try {
      return await prisma.document.update({
        where: {
          id: documentId,
        },
        data: {
          aiSummary: JSON.stringify({
            ...analysis,
            metadata: {
              analyzedByRole: userRole,
              documentTitle: documentTitle || null,
            },
          }),
          tags: ['ai-analyzed', userRole.toLowerCase()],
        },
      });
    } catch (error) {
      console.error('Error guardando análisis:', error);
      throw new Error('Error guardando análisis');
    }
  }

  /**
   * Obtener análisis previos de un cliente
   */
  static async getClientAnalyses(clientId: string) {
    try {
      const documents = await prisma.document.findMany({
        where: {
          clientId,
          aiSummary: { not: null },
        },
        select: {
          id: true,
          title: true,
          description: true,
          aiSummary: true,
          uploadedAt: true,
          uploadedBy: true,
        },
        orderBy: {
          uploadedAt: 'desc',
        },
      });

      return documents.map((doc) => ({
        ...doc,
        analysis: (() => {
          if (!doc.aiSummary) return null;
          try {
            return JSON.parse(doc.aiSummary);
          } catch {
            return null;
          }
        })(),
      }));
    } catch (error) {
      console.error('Error obteniendo análisis:', error);
      throw new Error('Error obteniendo análisis');
    }
  }

  /**
   * Generar explicación de hallazgos para diferentes roles
   */
  static async explainFindings(
    analysis: AIAnalysisResult,
    userRole: UserRole
  ): Promise<string> {
    if (!model) {
      throw new Error('Servicio de IA no configurado');
    }

    try {
      const roleContext: Record<UserRole, string> = {
        JEFE: '¿Cómo afecta esto a la estrategia y decisiones de negocio?',
        SECRETARIA:
          '¿Qué acciones de seguimiento, comunicación y organización se deben ejecutar?',
        ASISTENTE: '¿Cuáles son las acciones operativas específicas?',
        DOMICILIARIO:
          '¿Qué acciones logísticas o de entrega se deben priorizar y en qué orden?',
        ADMIN:
          '¿Qué controles y acciones administrativas se deben priorizar para reducir riesgos?',
      };
      const context = roleContext[userRole] || 'Explica los hallazgos principales';
      const context = roleContext[userRole as keyof typeof roleContext] || 'Explica los hallazgos principales';

      const prompt = `
Basándote en este análisis de documento, ${context}

Análisis:
${JSON.stringify(analysis, null, 2)}

Proporciona una explicación clara y accionable en máximo 300 palabras.`;

      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error('Error explicando hallazgos:', error);
      throw new Error('Error explicando hallazgos');
    }
  }

  /**
   * Construir prompt para análisis
   */
  private static buildAnalysisPrompt(input: AIAnalysisInput): string {
    const analysisTypePrompts = {
      general: 'Análisis general del documento',
      risks: 'Enfócate en identificar riesgos empresariales',
      recommendations: 'Enfócate en proporcionar recomendaciones accionables',
      summary: 'Proporciona un resumen ejecutivo',
    };

    const typeContext = analysisTypePrompts[input.analysisType || 'general'];
    const roleContext = input.userRole
      ? `El análisis será consumido por un usuario con rol ${input.userRole}.`
      : '';
    const clientContext = input.clientId
      ? `El documento está asociado al cliente con ID ${input.clientId}.`
      : '';

    return `
Realiza un ${typeContext} del siguiente contenido empresarial.
${roleContext}
${clientContext}

Contenido:
${input.documentContent.substring(0, 3000)}

Responde ÚNICAMENTE con este formato JSON (sin explicaciones adicionales):
{
  "summary": "resumen ejecutivo del documento",
  "keyPoints": ["punto clave 1", "punto clave 2", "punto clave 3"],
  "risks": [
    {
      "description": "descripción del riesgo",
      "severity": "CRÍTICO|ALTO|MEDIO|BAJO",
      "recommendation": "cómo mitigarlo"
    }
  ],
  "recommendations": [
    {
      "category": "categoría",
      "priority": "ALTA|MEDIA|BAJA",
      "description": "descripción",
      "suggestedAction": "acción a tomar",
      "expectedImpact": "impacto esperado"
    }
  ],
  "sentiment": "POSITIVO|NEUTRAL|NEGATIVO",
  "confidenceScore": 0.85
}`;
  }

  /**
   * Parsear JSON desde respuestas de modelo (incluyendo bloques markdown)
   */
  private static parseJSONResponse(responseText: string): any {
    const cleaned = responseText
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Respuesta de IA no contiene JSON válido');
    }

    return JSON.parse(jsonMatch[0]);
  }

  /**
   * Verificar si el servicio está disponible
   */
  static isAvailable(): boolean {
    return !!model && !!apiKey;
  }

  /**
   * Obtener estado del servicio
   */
  static getStatus(): { available: boolean; message: string } {
    if (!apiKey) {
      return {
        available: false,
        message: 'GEMINI_API_KEY no configurada. Configura la variable de entorno.',
      };
    }

    if (!model) {
      return {
        available: false,
        message: 'Modelo Gemini no inicializado',
      };
    }

    return {
      available: true,
      message: 'Servicio de IA operacional (Gemini 1.5 Flash)',
    };
  }
}
