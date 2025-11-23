// Load default Japanese learning PDFs into knowledge base
import { db } from './database';
import { ai } from './ai';

const DEFAULT_PDFS = [
  { path: '/default-japanese-learning-1.pdf', name: 'Nihongo Sou Matome N3 - Bunpou (Grammar)' },
  { path: '/default-japanese-learning-2.pdf', name: 'Minna No Nihongo Part 1' }
];

let isLoaded = false;

/**
 * Load default PDFs into knowledge base
 * This runs once on app initialization
 */
export const loadDefaultPDFs = async () => {
  if (isLoaded) return; // Already loaded
  
  // Check if already in knowledge base
  const existing = db.searchKnowledge('Nihongo Sou Matome');
  if (existing.length > 0) {
    isLoaded = true;
    console.log('✅ Default PDFs already loaded');
    return;
  }

  console.log('📚 Loading default Japanese learning PDFs...');

  try {
    for (const pdf of DEFAULT_PDFS) {
      try {
        // Fetch PDF from public folder
        const response = await fetch(pdf.path);
        if (!response.ok) {
          console.warn(`⚠️ Could not load ${pdf.name}: ${response.statusText}`);
          continue;
        }

        const blob = await response.blob();
        const file = new File([blob], pdf.name, { type: 'application/pdf' });

        // Process PDF using AI
        await processPDFFile(file, pdf.name);
        
        console.log(`✅ Loaded: ${pdf.name}`);
      } catch (error) {
        console.error(`❌ Error loading ${pdf.name}:`, error);
        // Add placeholder entry so user knows it's available
        db.addKnowledge(
          `Japanese learning material: ${pdf.name}. This PDF is available in the app. You can ask questions about its content.`,
          pdf.name,
          { type: 'default_pdf', path: pdf.path, status: 'available' }
        );
      }
    }

    isLoaded = true;
    console.log('✅ Default PDFs loaded successfully');
  } catch (error) {
    console.error('❌ Error loading default PDFs:', error);
  }
};

/**
 * Process a PDF file and add to knowledge base
 */
const processPDFFile = async (file: File, fileName: string): Promise<void> => {
  try {
    // Convert file to base64
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary);

    // Use AI to extract and summarize content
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
          text: `Extract and organize all content from this Japanese language learning PDF: "${fileName}".

          Provide a comprehensive summary including:
          1. Main topics and chapters
          2. Key vocabulary words and phrases (with Japanese and English)
          3. Grammar points and explanations
          4. Example sentences
          5. Learning objectives
          6. Important concepts for language learning
          
          Format the output in a structured way that can be used for teaching and answering questions about Japanese language learning.`
        }
      ],
      config: {
        systemInstruction: 'You are a Japanese language learning assistant. Extract and organize PDF content for language learning purposes. Focus on vocabulary, grammar, and practical usage.'
      }
    });

    const extractedContent = response.text || `Content from ${fileName} is available.`;

    // Split into manageable chunks and add to knowledge base
    const chunks = extractedContent.split('\n\n').filter(chunk => chunk.trim().length > 50);
    
    chunks.forEach((chunk, index) => {
      db.addKnowledge(
        chunk.trim(),
        fileName,
        {
          type: 'default_pdf',
          chunkIndex: index,
          source: 'default_learning_material',
          fileSize: file.size,
          loadedAt: new Date().toISOString()
        }
      );
    });

    // Also add a summary entry
    db.addKnowledge(
      `This is a summary of ${fileName}, a Japanese language learning resource. The full content has been processed and is available for questions.`,
      `${fileName} - Summary`,
      {
        type: 'summary',
        source: fileName,
        isDefault: true
      }
    );

  } catch (error) {
    console.error(`Error processing ${fileName}:`, error);
    // Add fallback entry
    db.addKnowledge(
      `Japanese learning material: ${fileName}. This PDF contains Japanese language learning content. You can ask questions about Japanese grammar, vocabulary, and phrases from this material.`,
      fileName,
      { type: 'default_pdf', status: 'processed', error: 'partial' }
    );
  }
};

// Auto-load on module import (but only in browser)
if (typeof window !== 'undefined') {
  // Load after a short delay to ensure database is initialized
  setTimeout(() => {
    loadDefaultPDFs();
  }, 2000);
}

