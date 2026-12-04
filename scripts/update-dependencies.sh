#!/bin/bash

# Dependency Update Script for Snapo Poker Trainer
# Generated from dependency audit on 2026-01-06

echo "🔍 Snapo Poker Trainer - Dependency Update Script"
echo "=================================================="
echo ""

# Step 1: Fix security vulnerabilities
echo "Step 1: Fixing security vulnerabilities..."
echo "-------------------------------------------"
npm audit fix --force
echo ""

# Step 2: Update safe minor versions
echo "Step 2: Updating safe minor versions..."
echo "---------------------------------------"
npm update lucide-react @tanstack/react-query
npm update @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio
npm update @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible
npm update @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm update @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar
npm update @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress
npm update @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select
npm update @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot
npm update @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast
npm update @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip
echo ""

# Step 3: Update Vite (requires testing)
echo "Step 3: Updating Vite to latest 6.x (REQUIRES TESTING)..."
echo "----------------------------------------------------------"
read -p "Do you want to update Vite to v6.x? This may have breaking changes. (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]
then
    npm install vite@latest
    echo "✅ Vite updated. Please run 'npm run build' and 'npm run dev' to test."
else
    echo "⏭️  Skipped Vite update."
fi
echo ""

# Step 4: Optional - Remove unused dependencies
echo "Step 4: Remove unused dependencies (OPTIONAL)..."
echo "------------------------------------------------"
echo "The following dependencies are installed but their UI components are not used:"
echo "  - embla-carousel-react (carousel)"
echo "  - cmdk (command palette)"
echo "  - recharts (charts)"
echo "  - input-otp (OTP input)"
echo ""
read -p "Do you want to remove unused dependencies? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]
then
    npm uninstall embla-carousel-react cmdk recharts input-otp
    echo "Removing unused UI component files..."
    rm -f src/components/ui/carousel.tsx
    rm -f src/components/ui/command.tsx
    rm -f src/components/ui/chart.tsx
    rm -f src/components/ui/input-otp.tsx
    echo "✅ Unused dependencies removed."
else
    echo "⏭️  Keeping all dependencies for future use."
fi
echo ""

echo "✅ Update complete!"
echo ""
echo "⚠️  NEXT STEPS:"
echo "1. Run 'npm run build' to test the build"
echo "2. Run 'npm run dev' to test the development server"
echo "3. Review DEPENDENCY_AUDIT.md for remaining updates"
echo "4. Consider updating @hookform/resolvers, zod, and react-router-dom individually"
echo ""
