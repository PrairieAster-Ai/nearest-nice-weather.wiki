# Project Management Charter - Nearest Nice Weather

*The agile framework used to run this project, and an honest note on how it was adapted for a team of one.*

**Purpose**: Define the working framework and cadence
**Methodology**: Scrum-inspired, with an enhanced work breakdown structure
**Last Updated**: June 29, 2026

> 🟡 **Honest framing: solo + AI, not a team.** This charter describes a *full* Scrum process (standups, sprint reviews with stakeholders, peer PR review, team velocity). In reality this was a **solo project with AI pairing**: there was no team to hold standups with. I built it this way to *practice running a real product process* and to keep myself disciplined, and it genuinely shaped how I worked: a real Capability to Epic to Story backlog with estimates, sprint-sized increments, written acceptance criteria, retrospective notes, and a "definition of done" enforced by CI. But I want to be clear about what's aspirational team-process vocabulary versus what one person actually did. **What was real and solo:** the WBS hierarchy, story-point estimation, sprint cadence, the backlog on the [project board](https://github.com/orgs/PrairieAster-Ai/projects/2), and CI-enforced quality gates. **What's illustrative of how I'd run it with a team:** the ceremonies involving other people (standups, stakeholder reviews, peer review turnaround targets). I'd rather show I know how a team process *should* work and am honest that I ran a solo adaptation of it.

---

## 🎯 Charter Overview

This charter establishes the working agreement between all team members (including AI assistants) to maintain productive, coordinated development cycles. As the team scales, this document serves as the foundation for onboarding and alignment.

**Core Philosophy**: Incremental development where each feature builds foundation for the next, preserving working functionality as sacred infrastructure.

---

## 📊 Work Breakdown Structure (WBS)

### Enhanced Agile Hierarchy

Our Scrum implementation extends the traditional Epic to Story to Task structure with Capabilities and Features for better strategic alignment:

```
Capability (Strategic Business Objective)
    └── Feature (Major Functional Area)
        └── Epic (Large User Journey)  
            └── Story (User-Facing Deliverable)
                └── Task (Technical Implementation)
```

### Work Item Definitions

#### **Capability** (Work Item Type = Capability)
- **Definition**: High-level business objective that delivers significant user or business value
- **Scope**: 3-6 months of work across multiple sprints
- **Example**: "Expand POI Database via Overpass API" - 7x location coverage expansion
- **Success Metrics**: Business KPIs, user adoption, revenue impact
- **Owner**: Product/Business stakeholder
- **GitHub Project**: NearestNiceWeather App Development
- **Label**: `type: capability`

#### **Feature** (Work Item Type = Feature)  
- **Definition**: Major functional area that realizes part of a capability
- **Scope**: 1-3 months, typically spans 2-6 sprints
- **Example**: "Automated POI Data Import Pipeline"
- **Success Metrics**: Functional completeness, performance targets
- **Owner**: Technical lead or architect

#### **Epic** (Work Item Type = Epic)
- **Definition**: Large user journey or technical initiative
- **Scope**: 2-6 sprints (4-12 weeks)
- **Example**: "Real-time Weather Integration"
- **Success Metrics**: User story completion, acceptance criteria met
- **Owner**: Development team lead

#### **Story** (Work Item Type = Story)
- **Definition**: User-facing deliverable following "As a... I want... So that..." format
- **Scope**: Completable within single sprint (1-2 weeks)
- **Example**: "As a user, I want to filter POIs by weather conditions"
- **Acceptance Criteria**: Specific, testable requirements
- **Owner**: Individual developer

#### **Task** (Work Item Type = Task)
- **Definition**: Technical work item to implement part of a story
- **Scope**: 1-8 hours of focused work
- **Example**: "Implement duplicate detection algorithm"
- **Completion**: Code complete, tested, reviewed
- **Owner**: Individual developer

---

## 🏃 Sprint Cadence & Ceremonies

### Sprint Structure
- **Duration**: 2-week sprints (10 working days)
- **Capacity**: 6-8 story points per developer per sprint
- **Buffer**: 20% capacity reserved for bug fixes and technical debt

### Sprint Ceremonies

#### **Sprint Planning** (Day 1)
- **Duration**: 2 hours
- **Participants**: Entire team
- **Inputs**: Prioritized backlog, team capacity
- **Outputs**: Sprint backlog, committed stories
- **Process**:
  1. Review sprint goal and capability objectives
  2. Break down stories into tasks
  3. Estimate using story points (Fibonacci: 1, 2, 3, 5, 8, 13)
  4. Commit to achievable sprint backlog
  5. Identify risks and dependencies

#### **Daily Standup** (Daily)
- **Duration**: 15 minutes maximum
- **Format**: What I did, what I'm doing, blockers
- **Focus**: Progress toward sprint goal
- **Action**: Blockers addressed immediately after standup

#### **Sprint Review** (Day 10)
- **Duration**: 1 hour
- **Participants**: Team + stakeholders
- **Demo**: Working software from sprint
- **Feedback**: Gathered and incorporated into backlog

#### **Sprint Retrospective** (Day 10)
- **Duration**: 1 hour  
- **Participants**: Development team only
- **Format**: What went well, what didn't, improvements
- **Output**: 1-2 actionable improvements for next sprint

---

## 📈 GitHub Project Integration

### Custom Field Configuration

Our GitHub Project uses the **"Work Item Type"** custom field to properly categorize work items in the hierarchy:

#### **Work Item Type** (Custom Field)
```yaml
Custom Field Values:
- Capability    # Strategic business objectives (3-6 months)
- Feature       # Major functional areas (1-3 months)
- Epic          # Large initiatives (2-6 sprints)
- Story         # User deliverables (1 sprint)
- Task          # Technical work items (1-8 hours)
```

This custom field enables:
- Proper hierarchical organization in project views
- Filtering and grouping by work item type
- Automated workflows based on item type
- Clear visibility of work breakdown structure

#### **Additional Project Fields**
```yaml
Standard Fields:
- Status        # Backlog/Ready/In Progress/Review/Done
- Priority      # High/Medium/Low
- Estimate      # Story points (1,2,3,5,8,13)
- Sprint        # Current sprint assignment
- Milestone     # Release target

Custom Fields:
- Work Item Type    # Capability/Feature/Epic/Story/Task
- Business Value    # Revenue/Engagement/Technical/Growth
- Risk Level        # High/Medium/Low
- Team             # Backend/Frontend/Infrastructure
```

#### **Label Strategy** (Supporting Metadata)
While Work Item Type handles categorization, labels provide additional context:
```yaml
Component Labels:
- component: poi-database
- component: weather-api
- component: frontend
- component: infrastructure

State Labels:
- blocked: <reason>
- needs-review
- ready-to-deploy

Size Labels (T-shirt sizing):
- size: xs  # <2 hours
- size: s   # 2-4 hours
- size: m   # 1-2 days
- size: l   # 3-5 days
- size: xl  # 1+ week
```

### Project Board Configuration

**Board Columns**:
1. **📋 Backlog** - Prioritized future work
2. **🎯 Sprint Ready** - Refined and estimated for next sprint
3. **🏃 Sprint Active** - Current sprint commitment
4. **🚧 In Progress** - Actively being worked
5. **👀 In Review** - Code review/testing
6. **✅ Done** - Completed in sprint
7. **🚀 Deployed** - Released to production

**View Configurations**:
- **Planning View**: Group by Work Item Type, then sort by Priority
- **Sprint View**: Filter by Sprint, then group by Status
- **Capability View**: Filter by Work Item Type = Capability, then show Features/Epics
- **Team View**: Group by Team, then filter by Sprint

**Automation Rules**:
- Work Item Type = Capability: auto-add to roadmap view
- Work Item Type = Story + Sprint set: auto-move to Sprint Active
- PRs linked to issues: auto-move to In Review
- Merged PRs: auto-move issues to Done
- Deployed tags: auto-move to Deployed

### Issue Creation Process

When creating new issues in the GitHub Project:

1. **Select appropriate Work Item Type** in custom field:
   - Capability: For new strategic objectives
   - Feature: For major functional areas
   - Epic: For multi-sprint initiatives
   - Story: For user-facing deliverables
   - Task: For technical implementation work

2. **Set required fields**:
   - Title: Clear, descriptive name
   - Work Item Type: Select from dropdown
   - Priority: High/Medium/Low
   - Estimate: Story points for stories/tasks
   - Description: Include acceptance criteria

3. **Link relationships**:
   - Stories link to parent Epic
   - Epics link to parent Feature
   - Features link to parent Capability
   - Tasks link to parent Story

Example issue creation:
```bash
gh issue create \
  --title "As a user, I want to filter POIs by weather" \
  --body "Acceptance criteria..." \
  --project "NearestNiceWeather.com App Development" \
  --label "component: frontend,size: m"
  
# Then in GitHub Project UI:
# - Set Work Item Type = Story
# - Set Estimate = 5 points
# - Link to Epic: Weather Filtering
```

---

## 🤝 Team Collaboration Patterns

### Development Workflow

#### **Incremental Development Strategy**
Following PROJECT_CHARTER.md principles:
1. **Each feature builds foundation** for the next
2. **Never break working functionality** (Sacred Infrastructure Rule)
3. **Additive development only** - extend, don't replace
4. **Test current state** before any changes
5. **Document working features** in Status tracking

#### **Pull Request Process**
1. **Branch Naming**: `type/brief-description` (e.g., `feature/overpass-api-integration`)
2. **PR Template**: Links issue, describes changes, includes testing
3. **Review Requirements**: 
   - Code review by team member
   - All tests passing
   - No regression in existing features
4. **Merge Strategy**: Squash and merge to maintain clean history

#### **Communication Protocols**
- **Async First**: Use GitHub issues/PRs for decisions and discussions
- **Sync When Needed**: Video calls for complex design or blockers
- **Documentation**: Decisions recorded in issues or wiki
- **Context Preservation**: SESSION-HANDOFF.md for work continuity

### AI Assistant Integration

#### **Working with Claude Code**
- **Context**: PROJECT_CHARTER.md + CLAUDE.md + CLAUDE.local.md
- **PRD Workflow**: Work >30 minutes requires PRD with success criteria
- **Commit Messages**: Include Status and Next sections for context
- **Todo Tracking**: TodoWrite tool for task management
- **Session Handoff**: Update SESSION-HANDOFF.md for continuity

#### **Coordination Patterns**
- Clear task assignments via GitHub issues
- Explicit acceptance criteria in stories
- Regular context sync via documentation updates
- Git commits as project narrative

---

## 📊 Velocity & Metrics

### Team Metrics
- **Velocity**: Story points completed per sprint (target: 60-80)
- **Burndown**: Daily progress toward sprint completion
- **Cycle Time**: Issue created to deployed (target: <2 weeks)
- **Bug Rate**: Defects per sprint (target: <10% of velocity)

### Individual Metrics
- **Focus**: Stories completed vs started (target: >80%)
- **Quality**: Defect escape rate (target: <5%)
- **Collaboration**: PR review turnaround (target: <4 hours)

### Capability Metrics
- **Progress**: Features completed / total features
- **Timeline**: Actual vs estimated completion
- **Value**: Business KPIs achieved
- **Risk**: Issues identified and mitigated

---

## 🚀 Continuous Improvement

### Retrospective Actions
- Each sprint identifies 1-2 improvements
- Actions tracked as tasks in next sprint
- Quarterly charter review and update

### Process Evolution
- Start simple, add process only when needed
- Measure effectiveness of process changes
- Remove processes that don't add value

### Scaling Considerations
- **1-3 people**: Lightweight process, focus on communication
- **4-8 people**: Full Scrum ceremonies, clear ownership
- **9+ people**: Consider splitting into multiple teams

---

## ✅ Team Agreement

By participating in this project, all team members (human and AI) agree to:

1. **Follow the sprint cadence** and participate in ceremonies
2. **Update issue status** promptly and accurately
3. **Communicate blockers** immediately
4. **Preserve working functionality** as sacred infrastructure
5. **Document decisions** for future team members
6. **Continuously improve** through retrospectives

This charter creates the foundation for productive, coordinated development that scales with team growth while maintaining the agility to respond to changing requirements.

---

**Related Documents**: 
- [PROJECT_CHARTER.md](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/PROJECT_CHARTER.md) - Technical development strategy
- [Getting Started](Getting-Started) - Onboarding guide
- [Architecture Overview](Architecture-Overview) - System design
- [GitHub Project Board](https://github.com/orgs/PrairieAster-Ai/projects/2) - Active work tracking