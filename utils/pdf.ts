// PDF processing utilities for Japanese learning materials

export interface PDFChunk {
  text: string;
  page: number;
  metadata?: Record<string, any>;
}

/**
 * Extract text from PDF file
 * Note: This is a simplified version. For production, use a proper PDF library like pdf.js
 */
export const extractTextFromPDF = async (file: File): Promise<PDFChunk[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      try {
        // For now, we'll use a simple approach
        // In production, you'd use pdf.js or send to backend for processing
        const arrayBuffer = e.target?.result as ArrayBuffer;
        
        // Extract text using AI
        const text = await extractTextFromPDFBuffer(arrayBuffer, file.name);
        
        // Split into chunks (simulate pages)
        const chunks: PDFChunk[] = text.split('\n\n').map((chunk, index) => ({
          text: chunk.trim(),
          page: Math.floor(index / 10) + 1, // Approximate pages
          metadata: {
            source: file.name,
            extractedAt: new Date().toISOString()
          }
        })).filter(chunk => chunk.text.length > 50); // Filter out very short chunks
        
        resolve(chunks);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Extract text from PDF buffer using AI
 * Converts PDF to base64 and uses Gemini to extract text content
 */
const extractTextFromPDFBuffer = async (buffer: ArrayBuffer, fileName: string): Promise<string> => {
  try {
    // Convert to base64
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary);
    
    // Use AI to extract text from PDF
    const { ai } = await import('../lib/ai');
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          inlineData: {
            mimeType: 'application/pdf',
            data: base64
          }
        },
        {
          text: `Extract all text content from this PDF file named "${fileName}". 
          Provide a comprehensive summary of the content, including:
          1. Main topics and chapters
          2. Key vocabulary and phrases
          3. Important concepts
          4. Any Japanese language learning content
          
          Format the output in a structured way that can be used for language learning.`
        }
      ],
      config: {
        systemInstruction: 'You are a PDF content extractor specialized in Japanese language learning materials. Extract and organize all text content in a structured format.'
      }
    });

    return response.text || `PDF content extracted from ${fileName}. File size: ${(buffer.byteLength / 1024 / 1024).toFixed(2)} MB`;
  } catch (error) {
    console.error('AI PDF extraction error:', error);
    // Fallback: return metadata
    return `PDF file: ${fileName}\nSize: ${(buffer.byteLength / 1024 / 1024).toFixed(2)} MB\n\nNote: PDF content will be processed when you ask questions about it in the chat.`;
  }
};

/**
 * Process PDF and add to knowledge base
 */
export const processPDFForKnowledgeBase = async (
  file: File,
  addKnowledge: (content: string, source: string, metadata?: Record<string, any>) => void
): Promise<void> => {
  try {
    // For large PDFs, we'll use AI to extract and summarize
    // Upload to chat widget and let AI process it
    const chunks = await extractTextFromPDF(file);
    
    // Add each chunk to knowledge base
    chunks.forEach((chunk, index) => {
      addKnowledge(
        chunk.text,
        file.name,
        {
          page: chunk.page,
          chunkIndex: index,
          fileSize: file.size,
          fileType: 'pdf'
        }
      );
    });
  } catch (error) {
    console.error('Error processing PDF:', error);
    throw error;
  }
};

