# Agent Development Conventions

**Version:** 1.0.0  
**Last Updated:** 2025-01-15

This document defines the rules and conventions for AI agents working on this codebase. All AI agents MUST follow these guidelines.

---

## 🎯 Core Principles

1. **Consistency is King** - Follow established patterns
2. **Specs Before Code** - Plan in `/specs`, then execute
3. **Tools Are Real** - Use actual file operations, not mocks
4. **Plan Mode First** - Analyze before building
5. **Higher-Order Thinking** - Compose prompts, don't repeat

---

## 📁 Directory Structure (MANDATORY)

```
project_root/
├── .gemini/                    # Gemini agent configuration
│   ├── commands/              # Custom slash commands (*.md)
│   ├── agent_instructions.md  # Project-specific AI instructions
│   └── config.json            # Agent settings
│
├── specs/                     # Execution specifications
│   ├── *.md                   # All specs in markdown
│   ├── current/               # Active specs
│   └── archive/               # Completed specs
│
├── commands/                  # Project slash commands
│   └── *.md                   # Command definitions
│
├── workflows/                 # Reusable workflows
│   ├── *.py                   # Workflow scripts
│   └── README.md              # Workflow documentation
│
├── gemini_p/                  # Core agent library
│   ├── agent.py               # Main agent class
│   ├── tools.py               # Tool declarations
│   ├── file_tools.py          # File operations
│   ├── slash_commands.py      # Command system
│   ├── higher_order_prompts.py # Prompt composition
│   └── prompt_architect.py    # AI prompt generation
│

│   └── [agent creates files here]
│
├── examples/                  # Usage examples
│   └── *.py                   # Example scripts
│
└── templates/                 # Prompt templates
    └── *.md                   # Reusable templates
```

### CRITICAL RULES

1. **NEVER** create files outside the project workspace during execution
2. **ALWAYS** save specs to `specs/` directory
3. **ALWAYS** load custom commands from `.gemini/commands/` and `commands/`
4. **NEVER** hardcode paths - use workspace_root
5. **ALWAYS** check if directories exist before operations

---

## 📋 Spec File Conventions

### Location

- Primary: `./specs/`
- Active work: `./specs/current/`
- Completed: `./specs/archive/`

### Naming Pattern

```
{feature}_{version}_spec.md
{component}_plan.md
{workflow}_specification.md
```

**Examples:**

- `auth_api_v1_spec.md`
- `ui_refactor_plan.md`
- `database_migration_specification.md`

### Required Frontmatter

```markdown
---
title: Feature Name
version: 1.0
created: 2025-01-15
status: draft | approved | in-progress | complete
author: AI Agent Name
estimated_complexity: simple | intermediate | advanced | expert
---
```

### Required Sections

1. **Overview** - What are we building?
2. **Requirements** - What must be true?
3. **Architecture** - How is it structured?
4. **Implementation Steps** - What's the workflow?
5. **Testing Strategy** - How do we verify?
6. **Success Criteria** - When are we done?

---

## 🔧 Tool Usage Rules

### File Operations

**ALWAYS use workspace-relative paths:**

```python
✅ CORRECT: create_file(path="src/main.py", content=...)
❌ WRONG:   create_file(path="/home/user/project/src/main.py", content=...)
```

**Read before write:**

```python
# ALWAYS check if file exists first
existing_content = read_file("src/config.py")
# Then update or create
```

**Use appropriate operations:**

- `create_file()` - New files only
- `update_file()` - Modify existing files
- `str_replace()` - Precise edits (Claude pattern)
- `delete_file()` - Remove files (requires confirmation)

### Bash Commands

**Allowed operations:**

```bash
✅ ls, cat, grep, find, git status
✅ npm install, pip install
✅ pytest, npm test
✅ git add, git commit
```

**Restricted operations (ask user first):**

```bash
⚠️  rm -rf, sudo, apt-get
⚠️  git push, git force
⚠️  npm publish, pip publish
```

### Git Operations

**Always use git_operations tool:**

```python
# Check status first
git_operations(operation="status")

# Then commit
git_operations(
    operation="commit",
    message="feat: Add authentication system"
)
```

**Commit message format:**

```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`

---

## 🎨 Plan Mode Rules

### When to Use Plan Mode

**ALWAYS use plan mode for:**

- Initial codebase analysis
- Architecture design
- Spec creation
- Refactoring planning
- Large feature planning

**DON'T use plan mode for:**

- Simple bug fixes
- Documentation updates
- Quick edits
- Test runs

### Plan Mode Workflow

```
1. Enable plan mode: agent.toggle_plan_mode()
2. Analyze and read files (read-only)
3. Build up context window
4. Generate execution plan
5. Save spec to ./specs/
6. Exit plan mode: agent.exit_plan_mode()
7. Human reviews spec
8. Execute in normal mode
```

### Allowed Tools in Plan Mode

- `read_file` ✅
- `list_directory` ✅
- `grep_files` ✅
- `glob_search` ✅
- `git_operations(status)` ✅

**NOT allowed:**

- `create_file` ❌
- `update_file` ❌
- `delete_file` ❌
- `bash` ❌ (except read-only commands)
- `git_operations(commit)` ❌

---

## 🔗 Higher-Order Prompt Patterns

### When to Use

**Use higher-order prompts when:**

- Generating N variations of something
- Running architect → editor chains
- Orchestrating multiple agents
- Batch operations with themes
- Meta-prompting (prompts that generate prompts)

### Available Patterns

1. **Infinite Agentic Loop** - Generate N variations

```python
   INFINITE_LOOP.render(
       spec_prompt="spec content",
       count=10,
       output_directory="./output"
   )
```

1. **Architect-Editor Chain** - Plan then execute

```python
   ARCHITECT_EDITOR.render(
       architect_prompt="planning task",
       editor_prompt="implementation task"
   )
```

1. **Multi-Agent Orchestrator** - Coordinate specialists

```python
   MULTI_AGENT.render(
       orchestrator_task="main task",
       workers=[list of worker configs]
   )
```

### Creating Custom Higher-Order Prompts

```python
from gemini_p.higher_order_prompts import HigherOrderPrompt

my_prompt = HigherOrderPrompt(
    name="my_workflow",
    description="What it does",
    template="Template with {{sub_prompt}} placeholders",
    sub_prompt_params=["sub_prompt"]
)
```

---

## ⚡ Slash Command Conventions

### Built-in Commands

```bash
/prime files=file1,file2           # Load context
/infinite spec=X output=Y count=N  # Generate variations  
/architect task="description"      # Create plan
/editor spec=plan.md               # Execute spec
/test target=module                # Generate tests
/analyze target=path               # Analyze code
/refactor target=path              # Plan refactoring
```

### Creating Custom Commands

**Location:** `./commands/` or `./.gemini/commands/`

**Format:**

```markdown
---
name: command_name
description: What it does
requires_plan_mode: false
allowed_tools: ["create_file", "bash"]
parameters:
  - name: param1
    description: Parameter description
    required: true
  - name: param2
    description: Optional param
    required: false
    default: "default"
---

Prompt template with {{param1}} and {{param2}}
```

### Command Naming

- Use lowercase with underscores: `migrate_db`, `deploy_staging`
- Be descriptive: `generate_api_docs` not `gen_docs`
- Verb-noun format: `create_component`, `analyze_performance`

---

## 🧪 Testing Standards

### Test File Locations

```
project_root/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
```

### Test Naming

```python
# Format: test_{what}_{scenario}_{expected}
def test_agent_plan_mode_restricts_writes():
    """Plan mode should prevent file creation."""
    pass

def test_slash_command_parses_arguments_correctly():
    """Command parser should extract key=value pairs."""
    pass
```

### When to Generate Tests

**ALWAYS generate tests for:**

- New agent tools
- Slash commands
- Higher-order prompts
- File operations
- Command parsing

**Run tests after:**

- Implementing new features
- Refactoring code
- Fixing bugs

---

## 📝 Code Style

### Python

```python
# Use type hints
def create_file(path: str, content: str) -> bool:
    pass

# Use docstrings
def my_function(arg: str) -> int:
    """
    Brief description.
    
    Args:
        arg: Description
    
    Returns:
        Description
    """
    pass

# Use dataclasses for structured data
from dataclasses import dataclass

@dataclass
class Config:
    workspace: str
    model: str
```

### Naming Conventions

- **Classes:** PascalCase (`GeminiAgent`, `SlashCommand`)
- **Functions:** snake_case (`create_file`, `parse_command`)
- **Constants:** UPPER_SNAKE_CASE (`INFINITE_LOOP`, `DEFAULT_MODEL`)
- **Private:** Leading underscore (`_internal_method`)

### Imports

```python
# Standard library
import os
from pathlib import Path

# Third party
from google import genai

# Local
from gemini_p.agent import GeminiAgent
```

---

## 🔍 Before Starting Work

### Pre-Flight Checklist

**ALWAYS do this FIRST:**

1. **Check for agent instructions:**

```python
   # Read .gemini/agent_instructions.md if exists
   instructions_path = Path(".gemini/agent_instructions.md")
   if instructions_path.exists():
       # Follow project-specific rules
```

1. **Scan existing specs:**

```bash
   ls specs/current/
   ls specs/*.md
```

1. **Check for related work:**

```bash
   /analyze target=. output_file=context.md
```

1. **Load custom commands:**

```bash
   ls commands/
   ls .gemini/commands/
```

1. **Review project README:**

```bash
   cat README.md
```

---

## 🚫 Anti-Patterns (NEVER DO THIS)

### ❌ DON'T: Write code without planning

```python
# BAD: Jump straight to implementation
create_file("src/auth.py", content="...")
```

```python
# GOOD: Plan first, then execute
agent.toggle_plan_mode()
# ... analyze and plan ...
agent.exit_plan_mode("auth_system_spec.md")
# ... then execute from spec ...
```

### ❌ DON'T: Use absolute paths

```python
# BAD
create_file("/home/user/project/src/main.py", ...)

# GOOD
create_file("src/main.py", ...)
```

### ❌ DON'T: Repeat similar prompts

```python
# BAD: Repeating manually
for i in range(10):
    agent.run(f"Create UI variation {i}")

# GOOD: Use higher-order prompt
infinite_prompt = INFINITE_LOOP.render(spec=ui_spec, count=10)
agent.run(infinite_prompt)
```

### ❌ DON'T: Skip spec creation for complex tasks

```python
# BAD: No spec for complex feature
agent.run("Build entire auth system")

# GOOD: Create spec first
agent.run("/architect task='Build auth system'")
# Review spec, then execute
agent.run("/editor spec=specs/auth_system_spec.md")
```

### ❌ DON'T: Ignore existing specs

```python
# BAD: Create duplicate spec
create_file("specs/new_feature.md", ...)

# GOOD: Check for existing specs first
existing_specs = list_directory("specs/")
# Reuse or extend existing specs
```

---

## ✅ Best Practices

### 1. Progressive Disclosure

**Start small, expand as needed:**

```python
# Phase 1: Prime context (plan mode)
/prime files=README.md,package.json

# Phase 2: Architect (plan mode)
/architect task="Add feature X"

# Phase 3: Execute (normal mode)
/editor spec_file=specs/feature_x_spec.md
```

### 2. Spec Versioning

```markdown
# When updating a spec, create new version
auth_api_v1_spec.md  # Original
auth_api_v2_spec.md  # OAuth added
auth_api_v3_spec.md  # MFA added
```

### 3. Batch Operations

```python
# Use higher-order prompts for batch work
INFINITE_LOOP.render(
    spec_prompt="component spec",
    count=5,
    batch_size=5  # Parallel execution
)
```

### 4. Context Caching

```python
# Use Gemini's context caching for large contexts
architect = PromptArchitect(use_gemini_cache=True)
result = architect.create_optimized_prompt(
    task="large task with lots of research",
    use_context_cache=True  # 90% cost savings!
)
```

### 5. Slash Command Composition

```bash
# Chain commands for workflows
/prime files=src/
/analyze target=src/ output_file=analysis.md
/refactor target=src/legacy.py focus=maintainability
```

---

## 🎓 Decision Trees

### Should I Use Plan Mode?

```
Is this a complex feature? ────YES──→ Use plan mode
         │
         NO
         ↓
Is this a refactoring? ────YES──→ Use plan mode
         │
         NO
         ↓
Is this initial analysis? ────YES──→ Use plan mode
         │
         NO
         ↓
Quick fix/simple change ──→ Skip plan mode
```

### Should I Create a Spec?

```
Will this take > 30 mins? ────YES──→ Create spec
         │
         NO
         ↓
Is it a new feature? ────YES──→ Create spec
         │
         NO
         ↓
Documentation/tests only ──→ Optional spec
```

### Should I Use Higher-Order Prompt?

```
Generating N variations? ────YES──→ Use INFINITE_LOOP
         │
         NO
         ↓
Need plan + execute? ────YES──→ Use ARCHITECT_EDITOR
         │
         NO
         ↓
Multiple specialists? ────YES──→ Use MULTI_AGENT
         │
         NO
         ↓
Single prompt is fine ──→ Direct execution
```

---

## 📚 Learning Resources

### Key Files to Read

1. `gemini_p/agent.py` - Core agent implementation
2. `gemini_p/higher_order_prompts.py` - Prompt patterns
3. `gemini_p/slash_commands.py` - Command system
4. `workflows/` - Example workflows
5. This file - Agent conventions

### Example Workflows

```bash
# See working examples in:
examples/plan_mode_workflow.py
workflows/infinite_ui_generator.py
workflows/architect_editor_pattern.py
workflows/multi_agent_example.py
```

---

## 🔄 Version History

- **v1.0.0** (2025-01-15) - Initial conventions established

---

## 📞 When In Doubt

**Follow this priority order:**

1. Check `.gemini/agent_instructions.md` (project-specific rules)
2. Follow this document (general conventions)
3. Check existing code patterns (consistency)
4. Ask user for clarification (when ambiguous)

**Never guess. Always verify.**

---

**Remember: Consistency is king in agentic prompt engineering.**
