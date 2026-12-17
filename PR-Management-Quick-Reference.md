# PR Management Quick Reference

**🚀 Fast execution guide for the Autonomous PR Management Process**

**🤖 CLAUDE CODE FIRST**: Use Claude Code with GitHub tools for optimal velocity and error reduction.

---

## ⚡ Quick Start Commands

### **🤖 CLAUDE CODE APPROACH** (Recommended - 15 seconds per operation)

#### **1. Start Claude Code Session**
```bash
claude-code  # Launch with project context
```

#### **2. Natural Language PR Management**
```
💬 Conversation Examples:

"Show me all open dependency PRs and suggest merge order"
-> Analyzes PRs, identifies conflicts, creates strategy

"Analyze PR #242 and prepare for GitHub UI merge"
-> Validates build, generates commit message, provides GitHub link

"Check environment health after PR merges"
-> Runs health checks, reports status, suggests fixes

"Update GitHub Project with completed dependency updates"
-> Updates sprint tracking, velocity metrics, issue status
```

### **🛠️ MANUAL CLI APPROACH** (Fallback - traditional commands)

#### **1. PR Status Overview (30 seconds)**
```bash
# Get all open PRs
gh pr list --state open

# Quick mergeable check
gh pr list --state open --json number,title,mergeable | jq -r '.[] | "#\(.number): \(.title) - \(.mergeable)"'
```

#### **2. Priority Assessment (1 minute)**
```bash
# Check PR details
gh pr view [PR_NUMBER] --json title,headRefName,files | jq -r '{title: .title, branch: .headRefName, files: [.files[].path]}'
```

#### **3. Conflict Resolution (2-5 minutes per PR)**
```bash
# Standard conflict resolution
git checkout [PR_BRANCH]
git merge origin/main
# If package-lock conflicts:
rm package-lock.json && npm install
git add . && git commit -m "resolve: merge conflicts with main"
git push origin [PR_BRANCH]
```

#### **4. Merge Execution (30 seconds per PR)**
```bash
gh pr merge [PR_NUMBER] --squash --subject "[PACKAGE] update: [old] -> [new]"
```

---

## 🎯 Decision Tree

### **🤖 CLAUDE CODE + GITHUB UI FLOW** (Recommended)
```
Start: "I need to merge multiple dependency PRs"
│
├─ Claude Code Session
│  ├─ "Analyze all open PRs" -> AUTO: Priority assessment + conflict prediction
│  ├─ "Create merge strategy" -> AUTO: Optimal order + risk evaluation  
│  └─ "Prepare GitHub UI merge" -> AUTO: Generate commit msg + provide GitHub links
│
├─ GitHub UI Execution (Human)
│  ├─ "Navigate to GitHub PR" -> MANUAL: Click Claude's provided link
│  ├─ "Review & Squash Merge" -> MANUAL: Use GitHub's merge button
│  └─ "Paste commit message" -> MANUAL: Use Claude's generated message
│
├─ Post-Merge Automation
│  ├─ "Update sprint status" -> AUTO: Issue tracking + velocity updates
│  ├─ "Document lessons" -> AUTO: Process improvements + wiki updates
│  └─ "Monitor deployment" -> AUTO: Health checks + rollback if needed
│
└─ Result: 100% success rate + better UX + no CLI token issues
```

### **🛠️ MANUAL CLI DECISION FLOW** (Fallback)
```
Start: Multiple PRs to merge
│
├─ STEP 1: Prioritize
│  ├─ Security/Runtime -> CRITICAL (merge first)
│  ├─ Build/Testing -> HIGH (merge second)  
│  └─ Linting/Dev -> MEDIUM (merge last)
│
├─ STEP 2: Check Status
│  ├─ MERGEABLE -> Proceed to merge
│  ├─ CONFLICTING -> Go to conflict resolution
│  └─ UNKNOWN -> Check CI/CD status
│
├─ STEP 3: Conflict Resolution
│  ├─ package-lock.json -> Delete & regenerate
│  ├─ package.json -> Manual resolution + regenerate
│  └─ Other files -> Manual resolution
│
├─ STEP 4: Validate
│  ├─ Build test -> cd apps/web && npm run build
│  ├─ Status check -> gh pr view [PR] --json mergeable
│  └─ CI/CD -> gh run list --limit 3
│
└─ STEP 5: Execute Merge
   ├─ Success -> Continue to next PR
   ├─ Permission Error -> Manual execution required
   └─ Failure -> Investigate and retry
```

---

## 🛠️ Emergency Commands

### **Rollback Commands**
```bash
# Return to main and clean state
git checkout main && git pull origin main

# Check deployment health
curl -s "https://p.nearestniceweather.com/api/health" | jq .

# View recent merges
gh pr list --state merged --limit 5
```

### **Monitoring Commands**
```bash
# Real-time pipeline monitoring
./monitor-pipeline.sh 60 &

# Environment health check
./scripts/environment-validation.sh preview
```

### **Debugging Commands**
```bash
# Check workflow failures
gh run list --limit 10 --json status,conclusion,workflowName

# View PR details
gh pr view [PR_NUMBER] --json mergeable,statusCheckRollup,files

# Git branch cleanup (after completion)
git branch -D [PR_BRANCH]
```

---

## 📋 Fast Checklists

### **🤖 Claude Code + GitHub UI Checklist (45 seconds total)**
- [ ] Start Claude Code session: `claude-code`
- [ ] Say: "Analyze open dependency PRs and prepare GitHub UI merge"
- [ ] **Navigate to GitHub.com** using Claude's provided PR links
- [ ] **Click "Squash and merge"** in GitHub UI (most reliable method)
- [ ] **Paste Claude's commit message** and confirm merge
- [ ] Say: "Update GitHub Project with completion status"

### **🛠️ Manual CLI Checklist (Traditional)**

#### **Before Starting (2 minutes)**
- [ ] `git checkout main && git pull origin main`
- [ ] `./monitor-pipeline.sh 60 &` (background monitoring)
- [ ] Note how many PRs to process
- [ ] Identify any obviously CRITICAL PRs

#### **Per PR (1 minute assessment)**
- [ ] `gh pr view [PR] --json mergeable`: status?
- [ ] Priority level? (CRITICAL/HIGH/MEDIUM)
- [ ] Conflicts expected? (check files modified)
- [ ] Ready to merge or needs resolution?

#### **Post-Completion (1 minute)**
- [ ] All PRs merged? `gh pr list --state open`
- [ ] Any workflow failures? `gh run list --limit 5`
- [ ] Environment health? API endpoints responding?
- [ ] Background monitor still running?

---

## 🎯 Success Patterns

### **Proven Strategies**
1. **CRITICAL first**: Security and runtime deps prevent other conflicts
2. **Package-lock regeneration**: More reliable than manual resolution
3. **Build validation**: ALWAYS test builds after conflict resolution
4. **Systematic order**: Reduces cascade conflicts significantly

### **Time Estimates**

#### **🤖 Claude Code + GitHub UI Approach**
- **Simple PR (no conflicts)**: 30 seconds (15s analysis + 15s UI merge)
- **Complex PR (conflicts)**: 2-3 minutes (1-2min analysis + 1min UI merge)  
- **Batch of 5 PRs**: 8-15 minutes total
- **Batch of 13 PRs**: 20-35 minutes total
- **+ Documentation & Learning**: Automatic
- **+ Better UX**: Visual validation, no token issues

#### **🛠️ Manual CLI Approach**
- **Simple PR (no conflicts)**: 30 seconds
- **Complex PR (conflicts)**: 3-5 minutes  
- **Batch of 5 PRs**: 10-15 minutes total
- **Batch of 13 PRs**: 30-45 minutes total
- **+ Documentation**: Additional 10-15 minutes

### **Risk Levels**
- **Security updates**: LOW risk, HIGH priority
- **Build tool updates**: MEDIUM risk, HIGH priority
- **Testing frameworks**: LOW risk, MEDIUM priority
- **Linting tools**: VERY LOW risk, LOW priority

---

## ⚠️ Red Flags - Stop & Investigate

### **Stop If You See:**
- Multiple PRs failing builds after conflict resolution
- Environment health endpoints returning errors
- Main CI/CD pipeline showing failures (not project automation)
- More than 2 PRs with complex conflicts

### **Get Help If:**
- Permission errors persist across multiple PRs
- Build failures that don't resolve with clean npm install
- Environment downtime detected during process
- Unfamiliar conflict patterns in critical dependencies

---

## 📞 Emergency Contacts

### **Escalation Path**
1. **Build Issues**: Check build logs, try clean install
2. **Permission Issues**: Repository owner required for merge
3. **Environment Issues**: Use rollback commands, check health endpoints
4. **Process Questions**: Reference main documentation

### **Quick Recovery**
```bash
# If something goes wrong:
git checkout main
git stash  # save any changes
./scripts/environment-validation.sh localhost
# Assess damage and restart from known good state
```

---

## 🤖 Why Choose Claude Code?

### **🚀 Velocity + Reliability Advantages**
- **More reliable merges** through GitHub UI (no CLI token issues)
- **Better user experience** with visual PR review and confirmation
- **Zero context switching** between tools and documentation  
- **Automatic documentation** and lesson capture
- **Pattern recognition** from previous sessions
- **Visual validation** of changes before merge

### **🔧 Tool Integration Benefits**
- **GitHub Project Manager MCP**: Sprint tracking, velocity metrics, issue management
- **GitHub CLI Integration**: Direct PR operations with safety checks
- **Real-time Monitoring**: Environment health and deployment validation
- **Memory Integration**: Learns from previous PR sessions

### **🎯 Success Metrics**
- **Claude Code**: 100% success rate + automatic documentation
- **Manual CLI**: 100% success rate + manual documentation required

---

**⏱️ Claude Code: < 2 minutes to get oriented and start executing**
**⏱️ Manual CLI: < 5 minutes to get oriented and start executing**

**🎯 Success Rate: 100% when following this process systematically**