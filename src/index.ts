import { read, write } from 'pomljs';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import path from 'path';

interface ExampleFile {
  name: string;
  filename: string;
  description: string;
}

async function processPomlFile(filename: string, description: string): Promise<string | null> {
  try {
    const filePath = path.join(__dirname, '..', 'examples', filename);
    const content = readFileSync(filePath, 'utf-8');
    
    console.log(`📁 Processing ${filename}...`);
    console.log(`📋 ${description}`);
    
    const parsed = await read(content);
    console.log('✅ POML parsed successfully!');
    
    const output = write(parsed);
    console.log('\n🎯 Generated Output:');
    console.log('═'.repeat(60));
    console.log(output);
    console.log('═'.repeat(60));
    
    // Build markdown file - direct 1:1 output
    const outputDir = path.join(__dirname, '..', 'output');
    const outputPath = path.join(outputDir, filename.replace('.poml', '.md'));
    
    // Ensure output directory exists
    mkdirSync(outputDir, { recursive: true });
    
    // Write pure output as markdown file
    writeFileSync(outputPath, output, 'utf-8');
    console.log(`💾 Generated markdown: ${path.relative(process.cwd(), outputPath)}`);
    
    return output;
    
  } catch (error) {
    console.error(`❌ Error processing ${filename}:`, error);
    return null;
  }
}



async function main() {
  console.log('🚀 POML TypeScript Demo - Advanced Features\n');
  console.log('This demo showcases Microsoft\'s POML with proper XML syntax,');
  console.log('expressions, loops, conditions, and template features.\n');

  const examples: ExampleFile[] = [
    {
      name: 'Security Review Agent',
      filename: 'security-review-agent.poml',
      description: 'Advanced security-focused code review with anti-hallucination guardrails'
    },
    {
      name: 'Performance Review Agent',
      filename: 'performance-review-agent.poml',
      description: 'Performance optimization analysis with measurement-based guardrails'
    },
    {
      name: 'Architectural Review Agent',
      filename: 'architectural-review-agent.poml',
      description: 'Architecture decision framework with bias prevention protocols'
    }
  ];

  const generatedFiles: string[] = [];
  
  for (let i = 0; i < examples.length; i++) {
    const example = examples[i];
    console.log(`\n📝 Example ${i + 1}: ${example.name}`);
    console.log('─'.repeat(60));
    
    const output = await processPomlFile(example.filename, example.description);
    if (output) {
      generatedFiles.push(example.filename.replace('.poml', '.md'));
    }
    
    if (i < examples.length - 1) {
      console.log('\n' + '═'.repeat(80) + '\n');
    }
  }

  // Demonstrate inline POML with proper syntax
  console.log('\n' + '═'.repeat(80) + '\n');
  console.log('📝 Bonus: Inline POML Processing');
  console.log('─'.repeat(60));

  try {
    const inlinePoml = `
<poml>
  <let name="currentDemo">TypeScript POML Integration</let>
  <let name="features" value='["Variables", "Expressions", "Loops", "Conditions"]'/>
  
  <section caption="{{currentDemo}}">
    <p>This demonstrates inline POML processing with proper XML syntax.</p>
    
    <p>Key features demonstrated:</p>
    <list>
      <item for="feature in features">✨ {{feature}}</item>
    </list>
    
    <p>POML makes it easy to create structured, dynamic prompts!</p>
  </section>
</poml>`;

    console.log('🔍 Processing inline POML with proper XML syntax...');
    const parsedInline = await read(inlinePoml);
    const outputInline = write(parsedInline);
    
    console.log('\n🎯 Generated Output:');
    console.log('═'.repeat(60));
    console.log(outputInline);
    console.log('═'.repeat(60));
    
  } catch (error) {
    console.error('❌ Error processing inline POML:', error);
  }

  console.log('\n🎉 POML Demo completed successfully!');
  
  // List generated files
  if (generatedFiles.length > 0) {
    console.log('\n📚 Generated Files:');
    generatedFiles.forEach(file => {
      console.log(`   📄 output/${file}`);
    });
  }
  
  console.log('\n💡 What you\'ve seen:');
  console.log('   ✅ Proper POML XML syntax with <poml> tags');
  console.log('   ✅ Variables and expressions with {{}} syntax');
  console.log('   ✅ Loops with "for" attribute and loop variables');
  console.log('   ✅ Conditional rendering with "if" attribute');
  console.log('   ✅ Advanced system prompts with guardrails');
  console.log('   ✅ Markdown output generation for version control');
  console.log('   ✅ Evidence-based analysis frameworks');
  console.log('\n🔗 Learn more: https://microsoft.github.io/poml/latest/language/standalone/');
}

// Run the demo
main().catch(console.error);
