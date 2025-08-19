# POML TypeScript Demo

This project demonstrates how to use Microsoft's POML (Prompt Markup Language) with TypeScript.

## What is POML?

POML is a markup language designed for creating structured prompts. It allows you to write prompts using Markdown-like syntax, making them more maintainable, version-controllable, and reusable for AI applications.

## Project Setup

This demo includes:
- ✅ TypeScript configuration with proper JSX support
- ✅ POML TypeScript package ([`pomljs`](https://www.npmjs.com/package/pomljs))
- ✅ Example `.poml` files demonstrating different use cases
- ✅ Build and development scripts
- ✅ Custom TypeScript declarations for the POML package

## Getting Started

1. **Install dependencies** (already done):
   ```bash
   npm install
   ```

2. **Run the demo**:
   ```bash
   npm run dev
   ```
   
   This will:
   - Process all POML examples and display output
   - Generate clean markdown files in `output/` directory
   - Create 1:1 conversions from `.poml` to `.md` for easy comparison

3. **Build the project**:
   ```bash
   npm run build
   npm start
   ```

## What the Demo Shows

The demo showcases eight comprehensive examples of POML features:

### 📝 Example 1: Simple POML
- **File**: `examples/simple.poml`
- **Features**: Basic variables, expressions, and XML structure
- **Demonstrates**: `<let>` variables, `{{}}` expressions, and basic markup

### 📝 Example 2: Complex AI Instructions
- **File**: `examples/complex.poml`
- **Features**: Advanced prompt engineering with loops and conditions
- **Demonstrates**: Arrays, `for` loops, conditional rendering, and structured AI prompts

### 📝 Example 3: Advanced Features
- **File**: `examples/advanced-features.poml`
- **Features**: Template engine capabilities and loop variables
- **Demonstrates**: Mathematical expressions, `loop.index`, filtering, and complex conditions

### 📝 Example 4: Data Processing
- **File**: `examples/data-demo.poml`
- **Features**: JSON data manipulation and analysis
- **Demonstrates**: Object processing, array methods, calculations, and data aggregation

### 📝 Example 5: Includes & Stylesheets
- **File**: `examples/includes-demo.poml` + `examples/header.poml`
- **Features**: Modular composition and styling
- **Demonstrates**: File includes, stylesheets, and CSS-like formatting

### 📝 Bonus: Inline POML Processing
- **Features**: Real-time POML processing from TypeScript strings
- **Demonstrates**: Dynamic POML generation and processing

### 🤖 Code Review Agent Examples
Advanced system prompts for AI code review agents with sophisticated guardrails:

#### 🔒 Security Review Agent
- **File**: `examples/security-review-agent.poml`
- **Features**: Vulnerability detection with anti-hallucination measures
- **Demonstrates**: Role definitions, structured analysis, evidence requirements, confidence scoring

#### ⚡ Performance Review Agent  
- **File**: `examples/performance-review-agent.poml`
- **Features**: Performance analysis with measurement-based guardrails
- **Demonstrates**: Step-by-step instructions, conditional logic, data tables, ROI analysis

#### 🏗️ Architectural Review Agent
- **File**: `examples/architectural-review-agent.poml`
- **Features**: Architecture decisions with bias prevention protocols
- **Demonstrates**: Complex data structures, decision frameworks, multi-criteria analysis

These examples showcase advanced prompting techniques including:
- **Cognitive bias prevention** protocols
- **Evidence-based analysis** requirements  
- **Structured output formatting** with JSON schemas
- **Confidence calibration** and uncertainty handling
- **Systematic review processes** with guardrails
- **Multi-dimensional evaluation** frameworks

## Key POML Concepts

Based on the [Microsoft POML documentation](https://microsoft.github.io/poml/latest/language/standalone/):

- **XML Structure**: Use `<poml>` tags to wrap content with proper XML syntax
- **Variables**: Define reusable values with `<let name="var">value</let>`
- **Expressions**: Dynamic content using `{{variable}}` or `{{expression}}`
- **Loops**: Iterate with `for="item in array"` attribute
- **Conditions**: Conditional rendering with `if="condition"` attribute
- **Loop Variables**: Access `loop.index`, `loop.first`, `loop.last`, `loop.length`
- **Data Types**: Support for strings, numbers, booleans, arrays, and objects
- **Includes**: Modular composition with `<include src="file.poml" />`
- **Stylesheets**: Apply consistent formatting with CSS-like styling
- **Processing Pipeline**: `read()` parses POML, `write()` outputs formatted text

## Project Structure

```
poml-test/
├── src/
│   ├── index.ts                    # Main demo application
│   └── pomljs.d.ts                 # TypeScript declarations for pomljs
├── examples/
│   ├── security-review-agent.poml  # Advanced security code review prompts
│   ├── performance-review-agent.poml # Performance analysis with guardrails
│   └── architectural-review-agent.poml # Architecture decision frameworks
├── output/                         # Generated markdown files (1:1 from POML)
│   ├── security-review-agent.md    # Clean system prompt output
│   ├── performance-review-agent.md # Clean system prompt output
│   └── architectural-review-agent.md # Clean system prompt output
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
└── README.md                      # This file
```

## Sample Output

When you run `npm run dev`, you'll see:
- Processing of all 3 code review agent examples
- Dynamic variable substitution and expression evaluation
- Conditional content rendering based on analysis domains
- Structured JSON output formats with guardrails
- Generated markdown files in `output/` directory
- Clean 1:1 conversion from POML source to usable system prompts

The demo processes over 500 lines of sophisticated POML code showcasing advanced prompting techniques, bias prevention protocols, and evidence-based analysis frameworks!

## Learn More

- [POML Documentation](https://microsoft.github.io/poml/latest/typescript/)
- [TypeScript API Reference](https://microsoft.github.io/poml/latest/typescript/)
- [pomljs on npm](https://www.npmjs.com/package/pomljs)
