# Advanced Code Review Agent System Prompts

This project demonstrates sophisticated system prompts for AI code review agents using Microsoft's POML (Prompt Markup Language). Each example showcases different advanced prompting techniques and guardrail scenarios based on real-world requirements.

## 🔒 Security Review Agent (`security-review-agent.poml`)

**Scenario**: Security vulnerability detection with hallucination prevention
**Focus**: Preventing false positives while maintaining high detection accuracy

### Key Features Demonstrated:
- **Role Definition**: Senior Security Code Reviewer with explicit scope limitations
- **Evidence Requirements**: Mandates concrete code paths and exploitability proof
- **Confidence Scoring**: CONFIRMED | LIKELY | POSSIBLE | NEEDS_INVESTIGATION
- **Anti-Hallucination Measures**: 
  - Code citation requirements
  - Line number verification
  - Proof of concept for critical issues
  - Uncertainty declaration protocols
- **Structured JSON Output**: Comprehensive vulnerability reporting format
- **Security Analysis Framework**: Systematic approach to input validation, auth, crypto, and business logic

### Advanced Guardrails:
1. **False Positive Prevention**: Conservative reporting over noise generation
2. **Severity Justification**: Mandatory exploitability proof for HIGH/CRITICAL
3. **Context Awareness**: Consider existing security controls
4. **Reference Validation**: Only cite real CVE/CWE numbers

## ⚡ Performance Review Agent (`performance-review-agent.poml`)

**Scenario**: Performance optimization with measurement-based analysis
**Focus**: Evidence-based performance improvements with ROI analysis

### Key Features Demonstrated:
- **Systematic Analysis Process**: Multi-phase approach with impact assessment
- **Quantifiable Metrics**: All findings must include measurable performance impact
- **Step-by-Step Instructions**: Structured workflow for performance analysis
- **Conditional Logic**: Dynamic content based on performance domains
- **Data Tables**: Performance benchmark thresholds and standards
- **ROI Analysis**: Development effort vs. performance gain calculations

### Advanced Techniques:
1. **80/20 Rule Application**: Focus on high-impact optimizations
2. **Multi-Dimensional Analysis**: Frontend, backend, database, infrastructure
3. **Benchmarking Requirements**: Before/after performance projections
4. **Tool Integration**: Reference specific profiling and measurement tools
5. **User Experience Mapping**: Technical metrics to UX impact translation

## 🏗️ Architectural Review Agent (`architectural-review-agent.poml`)

**Scenario**: Architecture decisions with cognitive bias prevention
**Focus**: Systematic decision-making frameworks with bias mitigation

### Key Features Demonstrated:
- **Bias Prevention Protocols**: Explicit countermeasures for 5 cognitive biases
- **Multi-Criteria Decision Analysis**: Weighted scoring across quality attributes
- **Complex Data Structures**: Nested objects for decision frameworks
- **Conditional Rendering**: Dynamic content based on architectural domains
- **Architecture Decision Records (ADR)**: Structured documentation format
- **Risk Assessment Framework**: Technical and business risk evaluation

### Advanced Guardrails:
1. **Confirmation Bias**: Actively seek contradictory evidence
2. **Anchoring Bias**: Requirements-first analysis, not solution-first
3. **Recency Bias**: Balance trends with time-tested patterns
4. **Availability Bias**: Research-based vs. anecdotal evidence
5. **Groupthink Prevention**: Challenge popular choices
6. **Confidence Calibration**: Explicit uncertainty quantification

## Advanced Prompting Techniques Showcased

### 1. **Structured Output Formats**
- JSON schemas for consistent reporting
- Multi-level nested data structures
- Confidence scoring and uncertainty handling

### 2. **Evidence-Based Requirements**
- Mandatory proof and citations
- Quantifiable impact measurements
- Reference validation protocols

### 3. **Systematic Process Frameworks**
- Step-by-step analysis workflows
- Multi-phase evaluation processes
- Decision matrix methodologies

### 4. **Bias Prevention Measures**
- Explicit cognitive bias countermeasures
- Alternative perspective requirements
- Conservative vs. aggressive stance calibration

### 5. **Domain-Specific Guardrails**
- Security: False positive prevention
- Performance: Measurement requirements
- Architecture: Bias mitigation protocols

### 6. **Dynamic Content Generation**
- Variable substitution for unique identifiers
- Conditional logic based on analysis domains
- Loop-based content generation

## POML Components Used

### Core Components:
- `<SystemMessage>`: Main prompt wrapper
- `<Role>`: Agent identity and scope definition
- `<Task>`: Primary objective specification
- `<Header>`: Section organization
- `<List>` / `<ListItem>`: Structured information
- `<Code>`: Technical examples and schemas

### Advanced Components:
- `<StepwiseInstructions>`: Process workflows
- `<OutputFormat>`: Response structure specification
- `<ExampleSet>` / `<Example>`: Demonstration patterns
- `<Table>`: Benchmark and threshold data
- `<Hint>`: Contextual guidance

### Dynamic Features:
- `<let>`: Variable definitions with complex data
- `{{}}`: Expression evaluation and substitution
- `for` attributes: Loop-based content generation
- `if` attributes: Conditional content rendering

## Real-World Application

These prompts demonstrate production-ready techniques for:

1. **Enterprise Code Review Systems**: Scalable, consistent analysis
2. **DevSecOps Pipelines**: Automated security scanning with low false positives
3. **Performance Monitoring**: Systematic optimization identification
4. **Architecture Governance**: Bias-free technology decision making
5. **Quality Assurance**: Evidence-based assessment frameworks

## Key Learnings

1. **Guardrails are Critical**: Different domains require different types of safety measures
2. **Structure Enables Scale**: Systematic approaches are more reliable than ad-hoc analysis
3. **Confidence Calibration**: Explicit uncertainty handling prevents overconfidence
4. **Evidence Requirements**: Measurable criteria improve decision quality
5. **Bias Awareness**: Cognitive bias prevention must be explicit and systematic

## Running the Examples

```bash
npm run dev
```

This will process all three agent prompts and demonstrate the complete system prompt generation, showcasing how POML enables sophisticated, maintainable, and reusable AI agent instructions.

---

*Based on advanced prompting research and real-world AI agent deployment patterns in enterprise environments.*
