# First Contribution Guide - Nearest Nice Weather

**Last Updated**: October 23, 2025
**Purpose**: Step-by-step guide for making your first code contribution

---

## 🤖 Accelerate Your First Contribution with Claude AI

Claude Code can help you through every step of your first contribution:

### Finding Work
```
💬 "What are some good first issues I could work on?"
💬 "Find issues labeled 'good-first-issue' that match my skills"
💬 "I'm comfortable with React/TypeScript, what should I work on?"
```

### Understanding the Issue
```
💬 "Explain issue #123 and what needs to be done"
💬 "Show me the code related to this issue"
💬 "What files do I need to modify to fix this?"
```

### Making Changes
```
💬 "Help me implement the solution for issue #123"
💬 "Review my changes before I commit"
💬 "Make sure my code follows the style guide"
💬 "Write tests for the changes I just made"
```

### Preparing Your PR
```
💬 "Generate a PR description for my changes"
💬 "Create a commit message following our conventions"
💬 "Check if I've covered all the PR checklist items"
```

### Addressing Feedback
```
💬 "The reviewer asked me to [feedback]. How should I address this?"
💬 "Help me understand this code review comment"
💬 "Update my code based on this review feedback: [paste comment]"
```

**Pro Tip**: Claude Code can see your entire repository context, so it understands what you're working on and can give specific, actionable advice.

---

## 🎯 Overview

This guide walks you through making your first contribution to Nearest Nice Weather, from finding an issue to getting your PR merged.

**Estimated Time**: 1-2 hours for your first contribution (or 30 minutes with Claude AI assistance!)

---

## 📋 Prerequisites

Before starting, make sure you have:
- [ ] Completed [Developer Quick Start](Developer-Quick-Start)
- [ ] Local development environment working (`npm start`)
- [ ] Read [Code Style Guide](Code-Style-Guide)
- [ ] Reviewed [PR Management workflow](PR-Management-Quick-Reference)

---

## Step 1: Find a Good First Issue

### Option A: Browse Good First Issues

1. Visit [GitHub Issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues)
2. Filter by label: `good-first-issue`
3. Look for issues that match your skills:
   - `frontend` - React/TypeScript UI work
   - `backend` - API/database work
   - `documentation` - Improve docs
   - `testing` - Add or fix tests

### Option B: Common First Contributions

Great first contributions that are always welcome:

**Documentation Improvements**:
- Fix typos or unclear instructions
- Add missing documentation
- Update outdated content
- Add code examples

**Testing**:
- Add test coverage for existing features
- Fix failing tests
- Add edge case tests

**Minor Bug Fixes**:
- Fix console warnings
- Improve error messages
- Fix broken links
- Resolve linting warnings

**UI Polish**:
- Improve button spacing
- Fix responsive design issues
- Improve loading states
- Add helpful tooltips

### Step 2: Claim the Issue

1. Comment on the issue: "I'd like to work on this!"
2. Wait for acknowledgment from maintainers (usually < 24 hours)
3. If approved, you'll be assigned to the issue

**Note**: If no response within 48 hours, feel free to start working anyway.

---

## Step 3: Create a Feature Branch

```bash
# 1. Make sure you're on main branch
git checkout main

# 2. Pull latest changes
git pull origin main

# 3. Create a new branch
# Format: type/issue-number-short-description
git checkout -b fix/123-update-button-text

# Branch naming convention:
# - fix/    : Bug fixes
# - feat/   : New features
# - docs/   : Documentation
# - test/   : Tests
# - refactor/: Code refactoring
```

---

## Step 4: Make Your Changes

### Development Workflow

```bash
# 1. Start development environment
npm start

# 2. Make your changes in your editor

# 3. Test your changes locally
# - Check browser at http://localhost:3001
# - Verify no console errors
# - Test the specific feature you changed

# 4. Run automated tests
npm run test

# 5. Run linting
cd apps/web
npm run lint
```

### Code Quality Checklist

Before committing, verify:
- [ ] Code follows [Code Style Guide](Code-Style-Guide)
- [ ] No TypeScript errors (`npm run build` succeeds)
- [ ] No ESLint warnings
- [ ] All tests pass (`npm run test`)
- [ ] Changes work in browser (no console errors)
- [ ] Feature works as expected

---

## Step 5: Commit Your Changes

### Commit Message Format

Use conventional commit format:

```bash
# Format: type(scope): description
#
# Examples:
git commit -m "fix(ui): update submit button text to be clearer"
git commit -m "docs(readme): add installation prerequisites"
git commit -m "feat(api): add pagination to POI endpoint"
git commit -m "test(map): add tests for location selection"

# Types:
# - fix:     Bug fixes
# - feat:    New features
# - docs:    Documentation
# - style:   Formatting (no code change)
# - refactor: Code restructuring
# - test:    Adding tests
# - chore:   Maintenance tasks
```

### Commit Process

```bash
# 1. Stage your changes
git add .

# 2. Commit with descriptive message
git commit -m "fix(ui): improve button spacing in filter panel"

# 3. Push to your branch
git push origin fix/123-update-button-text
```

---

## Step 6: Create a Pull Request

### PR Title Format

```
type(scope): brief description (#issue-number)

Examples:
fix(ui): improve button spacing in filter panel (#123)
feat(api): add distance sorting to POI results (#456)
docs(contributing): clarify branch naming convention (#789)
```

### PR Description Template

```markdown
## Description
Brief explanation of what this PR does.

## Related Issue
Fixes #123

## Changes Made
- Updated button spacing in filter panel
- Added margin-bottom to filter buttons
- Updated tests for new layout

## Testing
- [ ] Tested on Chrome
- [ ] Tested on Firefox
- [ ] Tested on mobile (responsive)
- [ ] All tests pass locally
- [ ] No console errors

## Screenshots (if UI change)
[Add before/after screenshots if relevant]

## Checklist
- [ ] Code follows style guide
- [ ] Tests pass
- [ ] Documentation updated (if needed)
- [ ] No console warnings/errors
```

### Create the PR

1. Go to [Pull Requests](https://github.com/PrairieAster-Ai/nearest-nice-weather/pulls)
2. Click "New Pull Request"
3. Select your branch as "compare"
4. Fill in title and description using template above
5. Click "Create Pull Request"

---

## Step 7: Code Review Process

### What Happens Next

1. **Automated Checks** (2-5 minutes):
   - CI/CD pipeline runs tests
   - Linting and type checking
   - Build verification
   
2. **Code Review** (typically 1-2 days):
   - Maintainer reviews your code
   - May request changes
   - May approve immediately if simple

3. **Address Feedback** (if needed):
   ```bash
   # Make requested changes
   # Commit and push to same branch
   git add .
   git commit -m "fix: address code review feedback"
   git push origin fix/123-update-button-text
   
   # PR updates automatically
   ```

4. **Merge** (after approval):
   - Maintainer will merge your PR
   - Your branch will be automatically deleted
   - Changes deploy to production

### Common Review Feedback

**Be prepared for requests like**:
- "Can you add a test for this?"
- "This variable name could be clearer"
- "Please update the documentation"
- "Can you run `npm run lint:fix`?"

**This is normal!** Code review helps maintain quality.

---

## Step 8: After Your PR is Merged

### Celebrate! 🎉

You're now a contributor! Your changes are live in production.

### Clean Up

```bash
# 1. Switch back to main
git checkout main

# 2. Pull latest changes (includes your merged PR)
git pull origin main

# 3. Delete your local branch
git branch -d fix/123-update-button-text
```

### What's Next?

- Find another issue to work on
- Help review other PRs
- Suggest new features
- Improve documentation

---

## 🆘 Common First-Time Issues

### Issue: CI/CD checks failing

**Solution**:
```bash
# Run checks locally before pushing
npm run test        # All tests
npm run build       # Type check
cd apps/web && npm run lint  # Linting

# If tests pass locally but fail in CI:
# - Make sure you pushed all changes
# - Check if .env variables are needed
# - Review CI/CD logs for details
```

---

### Issue: Merge conflicts

**Solution**:
```bash
# Update your branch with main
git checkout main
git pull origin main
git checkout your-branch-name
git merge main

# Resolve conflicts in your editor
# Look for <<<<<<< and >>>>>>> markers
# Keep the correct version

# Complete the merge
git add .
git commit -m "fix: resolve merge conflicts"
git push origin your-branch-name
```

---

### Issue: "Please sign commits"

**Solution**:
```bash
# Set up commit signing (one-time)
git config --global commit.gpgsign true

# Or amend last commit
git commit --amend --signoff
git push origin your-branch-name --force
```

---

## 📚 Additional Resources

- [Code Style Guide](Code-Style-Guide) - Coding standards
- [PR Management Guide](PR-Management-Quick-Reference) - Detailed PR workflow
- [Developer Quick Start](Developer-Quick-Start) - Setup guide
- [Troubleshooting FAQ](Troubleshooting-FAQ) - Common issues
- [GitHub Issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues) - Find work

---

## 💡 Tips for Success

1. **Start small**: Pick a simple issue for your first contribution
2. **Ask questions**: Comment on the issue if anything is unclear
3. **Test thoroughly**: Try to break your own code before submitting
4. **Read existing code**: Learn from how things are currently done
5. **Be patient**: Code review may take a few days
6. **Stay positive**: Feedback is about the code, not you!

---

**Welcome to the team!** Your contributions make this project better.

**Quick Links**:
- [GitHub Repository](https://github.com/PrairieAster-Ai/nearest-nice-weather)
- [Issues](https://github.com/PrairieAster-Ai/nearest-nice-weather/issues)
- [Pull Requests](https://github.com/PrairieAster-Ai/nearest-nice-weather/pulls)
- [Project Board](https://github.com/orgs/PrairieAster-Ai/projects/2)
