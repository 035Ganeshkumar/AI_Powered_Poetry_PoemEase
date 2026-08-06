import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Color conversion helper
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16)
  ] : [0, 0, 0];
};

// Enhanced PDF export with multiple layout options
export class PoemPDFExporter {
  constructor() {
    this.themes = {
      classic: {
        backgroundColor: '#ffffff',
        textColor: '#2d3748',
        accentColor: '#e53e3e',
        titleFont: 'times',
        bodyFont: 'times',
        titleSize: 24,
        bodySize: 14
      },
      modern: {
        backgroundColor: '#ffffff',
        textColor: '#1a202c',
        accentColor: '#3182ce',
        titleFont: 'helvetica',
        bodyFont: 'helvetica',
        titleSize: 22,
        bodySize: 13
      },
      vintage: {
        backgroundColor: '#fefcf0',
        textColor: '#744210',
        accentColor: '#d69e2e',
        titleFont: 'times',
        bodyFont: 'times',
        titleSize: 26,
        bodySize: 15
      },
      minimalist: {
        backgroundColor: '#ffffff',
        textColor: '#2d3748',
        accentColor: '#4a5568',
        titleFont: 'helvetica',
        bodyFont: 'helvetica',
        titleSize: 20,
        bodySize: 12
      }
    };
  }

  // Generate PDF with selected theme and layout
  async generatePDF(poem, options = {}) {
    try {
      console.log('Starting PDF generation...', { poem, options });
      
      // Validate input
      if (!poem || !poem.content) {
        throw new Error('Invalid poem data provided');
      }

      let {
        theme = 'classic',
        layout = 'standard',
        includeStats = true,
        includeInspirations = true,
        fontSize = 'medium'
      } = options;

      // Validate theme exists
      if (!this.themes[theme]) {
        console.warn(`Theme '${theme}' not found, using 'classic'`);
        theme = 'classic';
      }

      const pdf = new jsPDF('p', 'mm', 'a4');
      const themeConfig = this.themes[theme];
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      console.log('PDF initialized', { pageWidth, pageHeight });

      // Set background color
      const bgColor = hexToRgb(themeConfig.backgroundColor);
      pdf.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      switch (layout) {
        case 'standard':
          await this.generateStandardLayout(pdf, poem, themeConfig, pageWidth, pageHeight, includeStats, includeInspirations);
          break;
        case 'booklet':
          await this.generateBookletLayout(pdf, poem, themeConfig, pageWidth, pageHeight);
          break;
        case 'card':
          await this.generateCardLayout(pdf, poem, themeConfig);
          break;
        default:
          await this.generateStandardLayout(pdf, poem, themeConfig, pageWidth, pageHeight, includeStats, includeInspirations);
      }

      console.log('PDF generation completed');
      return pdf;

    } catch (error) {
      console.error('PDF Generation Error:', error);
      throw new Error(`Failed to generate PDF: ${error.message}`);
    }
  }

  async generateStandardLayout(pdf, poem, theme, pageWidth, pageHeight, includeStats, includeInspirations) {
    let currentY = 30;

    // Title
    pdf.setFont(theme.titleFont, 'bold');
    pdf.setFontSize(theme.titleSize);
    const textColor = hexToRgb(theme.textColor);
    pdf.setTextColor(textColor[0], textColor[1], textColor[2]);
    
    const title = poem.title || 'Untitled Poem';
    const titleLines = pdf.splitTextToSize(title, pageWidth - 40);
    
    titleLines.forEach((line, index) => {
      const textWidth = pdf.getTextWidth(line);
      pdf.text(line, (pageWidth - textWidth) / 2, currentY + (index * 12));
    });
    
    currentY += titleLines.length * 12 + 10;

    // Decorative line
    const accentColor = hexToRgb(theme.accentColor);
    pdf.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
    pdf.setLineWidth(0.5);
    pdf.line(pageWidth/2 - 20, currentY, pageWidth/2 + 20, currentY);
    currentY += 20;

    // Poem content
    pdf.setFont(theme.bodyFont, 'normal');
    pdf.setFontSize(theme.bodySize);
    pdf.setTextColor(textColor[0], textColor[1], textColor[2]);

    const content = poem.content || '';
    const lines = content.split('\n');
    const lineHeight = theme.bodySize * 0.4;

    lines.forEach(line => {
      if (currentY > pageHeight - 40) {
        pdf.addPage();
        currentY = 30;
        // Reset background for new page
        const bgColor = hexToRgb(theme.backgroundColor);
        pdf.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
        pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      }

      if (line.trim()) {
        const wrappedLines = pdf.splitTextToSize(line, pageWidth - 60);
        wrappedLines.forEach(wrappedLine => {
          pdf.text(wrappedLine, 30, currentY);
          currentY += lineHeight;
        });
      } else {
        currentY += lineHeight;
      }
    });

    // Date at bottom
    currentY += 20;
    pdf.setFontSize(10);
    pdf.setTextColor(102, 102, 102);
    
    const dateStr = new Date(poem.timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    const dateWidth = pdf.getTextWidth(`Created with PoemEase on ${dateStr}`);
    pdf.text(`Created with PoemEase on ${dateStr}`, (pageWidth - dateWidth) / 2, currentY);

    // Stats section
    if (includeStats) {
      currentY += 30;
      this.addStatsSection(pdf, poem, theme, currentY, pageWidth, pageHeight);
    }

    // Inspirations section
    if (includeInspirations && poem.selections) {
      currentY += 60;
      this.addInspirationsSection(pdf, poem, theme, currentY, pageWidth);
    }
  }

  addStatsSection(pdf, poem, theme, startY, pageWidth, pageHeight) {
    let currentY = startY;

    // Check if we need a new page
    if (currentY > pageHeight - 100) {
      pdf.addPage();
      currentY = 30;
    }

    // Stats header
    pdf.setFont(theme.bodyFont, 'bold');
    pdf.setFontSize(12);
    const accentColor = hexToRgb(theme.accentColor);
    pdf.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    pdf.text('Poem Statistics', 30, currentY);

    currentY += 10;
    
    // Stats content
    pdf.setFont(theme.bodyFont, 'normal');
    pdf.setFontSize(10);
    const textColor = hexToRgb(theme.textColor);
    pdf.setTextColor(textColor[0], textColor[1], textColor[2]);

    const wordCount = poem.content.trim() ? poem.content.trim().split(/\s+/).length : 0;
    const lineCount = poem.content.split('\n').length;
    const charCount = poem.content.length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    const stats = [
      `Lines: ${lineCount}`,
      `Words: ${wordCount}`,
      `Characters: ${charCount}`,
      `Est. reading time: ${readingTime} min`
    ];

    stats.forEach(stat => {
      pdf.text(stat, 35, currentY);
      currentY += 8;
    });
  }

  addInspirationsSection(pdf, poem, theme, startY, pageWidth) {
    let currentY = startY;

    if (!poem.selections) return;

    // Inspirations header
    pdf.setFont(theme.bodyFont, 'bold');
    pdf.setFontSize(12);
    const accentColor = hexToRgb(theme.accentColor);
    pdf.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    pdf.text('Creative Inspirations Used', 30, currentY);
    currentY += 15;

    pdf.setFont(theme.bodyFont, 'normal');
    pdf.setFontSize(10);
    const textColor = hexToRgb(theme.textColor);
    pdf.setTextColor(textColor[0], textColor[1], textColor[2]);

    // Topic
    if (poem.selections.topic) {
      pdf.text(`Topic: ${poem.selections.topic.replace('_', ' ').toUpperCase()}`, 35, currentY);
      currentY += 10;
    }

    // Emotions
    if (poem.selections.emotions?.length > 0) {
      pdf.text(`Emotions: ${poem.selections.emotions.join(', ')}`, 35, currentY);
      currentY += 10;
    }

    // Key words
    if (poem.selections.rhymes?.length > 0) {
      const words = poem.selections.rhymes.slice(0, 10).join(', ');
      pdf.text(`Key words: ${words}${poem.selections.rhymes.length > 10 ? '...' : ''}`, 35, currentY);
      currentY += 10;
    }
  }

  async generateBookletLayout(pdf, poem, theme, pageWidth, pageHeight) {
    // Simple booklet layout
    let currentY = 60;

    // Title
    pdf.setFont(theme.titleFont, 'bold');
    pdf.setFontSize(theme.titleSize + 4);
    const textColor = hexToRgb(theme.textColor);
    pdf.setTextColor(textColor[0], textColor[1], textColor[2]);

    const title = poem.title || 'Untitled Poem';
    const titleWidth = pdf.getTextWidth(title);
    pdf.text(title, (pageWidth - titleWidth) / 2, currentY);

    currentY += 30;

    // Content
    pdf.setFont(theme.bodyFont, 'normal');
    pdf.setFontSize(theme.bodySize + 2);
    
    const lines = poem.content.split('\n');
    lines.forEach(line => {
      if (currentY > pageHeight - 60) {
        pdf.addPage();
        currentY = 60;
      }
      if (line.trim()) {
        const textWidth = pdf.getTextWidth(line);
        pdf.text(line, (pageWidth - textWidth) / 2, currentY);
      }
      currentY += (theme.bodySize + 2) * 0.5;
    });
  }

  async generateCardLayout(pdf, poem, theme) {
    // Create a new PDF with card dimensions
    const cardPdf = new jsPDF('l', 'mm', [150, 100]);
    const pageWidth = cardPdf.internal.pageSize.getWidth();
    const pageHeight = cardPdf.internal.pageSize.getHeight();

    // Background
    const bgColor = hexToRgb(theme.backgroundColor);
    cardPdf.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
    cardPdf.rect(0, 0, pageWidth, pageHeight, 'F');

    let currentY = 25;

    // Title
    cardPdf.setFont(theme.titleFont, 'bold');
    cardPdf.setFontSize(16);
    const textColor = hexToRgb(theme.textColor);
    cardPdf.setTextColor(textColor[0], textColor[1], textColor[2]);

    const title = poem.title || 'Untitled Poem';
    const titleWidth = cardPdf.getTextWidth(title);
    cardPdf.text(title, (pageWidth - titleWidth) / 2, currentY);

    currentY += 10;

    // Content (limited)
    cardPdf.setFont(theme.bodyFont, 'normal');
    cardPdf.setFontSize(10);

    const lines = poem.content.split('\n').slice(0, 8);
    lines.forEach(line => {
      if (line.trim()) {
        const textWidth = cardPdf.getTextWidth(line);
        cardPdf.text(line, (pageWidth - textWidth) / 2, currentY);
      }
      currentY += 6;
    });

    return cardPdf;
  }

  // Save PDF with custom filename
  async savePDF(poem, options = {}) {
    try {
      const pdf = await this.generatePDF(poem, options);
      const filename = `${(poem.title || 'poem').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
      pdf.save(filename);
    } catch (error) {
      console.error('Save PDF Error:', error);
      throw error;
    }
  }

  // Get PDF as blob for further processing
  async getPDFBlob(poem, options = {}) {
    try {
      const pdf = await this.generatePDF(poem, options);
      return pdf.output('blob');
    } catch (error) {
      console.error('Get PDF Blob Error:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const pdfExporter = new PoemPDFExporter();