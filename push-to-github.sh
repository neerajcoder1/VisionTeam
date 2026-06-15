#!/bin/bash
set -e

REPO_URL="https://neerajcoder1:${GITHUB_TOKEN}@github.com/neerajcoder1/VisionTeam.git"
BRANCH="visionx-redesign"

echo "==> Configuring git..."
git config user.name "Neeraj Gahlout"
git config user.email "neerajcoder1@users.noreply.github.com"

echo "==> Adding GitHub remote..."
git remote remove github 2>/dev/null || true
git remote add github "$REPO_URL"

echo "==> Fetching remote info..."
git fetch github --no-tags 2>/dev/null || true

echo "==> Creating and pushing branch: $BRANCH"
git push github HEAD:refs/heads/$BRANCH --force

echo ""
echo "✅ Code pushed to branch: $BRANCH"
echo ""
echo "==> Creating Pull Request via GitHub API..."

PR_RESPONSE=$(curl -s -X POST \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/neerajcoder1/VisionTeam/pulls \
  -d "{
    \"title\": \"VisionX Redesign — animated dark blue portfolio\",
    \"head\": \"$BRANCH\",
    \"base\": \"main\",
    \"body\": \"## VisionX Animated Portfolio Redesign\n\nThis PR contains a full animated rebuild of the VisionX team portfolio.\n\n### What's new\n- Dark blue theme with animated coder hero\n- VisionX branding in navbar\n- Team profile photos\n- Gallery with 19 team photos and hover captions\n- Works section with Live Preview + GitHub buttons\n- Achievements section with 10 certificate images (clickable lightbox) + scrolling photo strip\n- Tech Stack section with real brand logos (react-icons)\n- Framer Motion animations throughout\n\nBuilt with React + Vite + TypeScript + Tailwind + Framer Motion.\"
  }")

PR_URL=$(echo "$PR_RESPONSE" | grep -o '"html_url": *"[^"]*pulls[^"]*"' | head -1 | cut -d'"' -f4)

if [ -n "$PR_URL" ]; then
  echo "✅ Pull Request created!"
  echo "🔗 Open it here: $PR_URL"
else
  echo "⚠️  PR creation response:"
  echo "$PR_RESPONSE" | grep -o '"message":"[^"]*"' | head -3
  echo ""
  echo "You can create the PR manually at:"
  echo "https://github.com/neerajcoder1/VisionTeam/compare/$BRANCH"
fi
