# HR Chatbot Application - Design Guidelines

## Design Approach
**System-Based Approach**: This HR corporate application uses shadcn/ui components with Tailwind CSS for a professional, consistent interface optimized for productivity and clarity.

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 0 0% 100% (white)
- Card backgrounds: 0 0% 98% 
- Primary brand: 217 91% 60% (corporate blue)
- Text: 222 47% 11%
- Borders: 214 32% 91%
- Chat status active: 142 76% 36% (green)
- Chat status offline: 0 84% 60% (red)

**Dark Mode:**
- Background: 222 47% 11%
- Card backgrounds: 217 33% 17%
- Primary brand: 217 91% 60%
- Text: 210 40% 98%
- Borders: 217 33% 24%
- Accent for highlights: 217 91% 60%

### B. Typography
- **Primary Font**: Inter or system font stack via Tailwind
- **Headings**: font-semibold to font-bold, text-2xl to text-4xl
- **Body**: font-normal, text-base to text-lg
- **Chat messages**: text-sm with leading-relaxed
- **Button text**: font-medium, text-sm

### C. Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Section padding: py-12 to py-20
- Card padding: p-6 to p-8
- Component gaps: gap-4 to gap-8

### D. Component Library

**Navigation Bar:**
- Fixed top position with backdrop-blur
- Height: h-16
- Logo/title on left, theme toggle on right
- Shadow-sm in light mode, subtle border in dark

**Feature Cards (3-4 cards):**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Rounded corners: rounded-xl
- Shadow on hover: hover:shadow-lg transition
- Icon at top (lucide-react), title, and description
- Card icons: MessageSquare, Calendar, FileText, HelpCircle

**Chatbot Icon (Bottom-Right):**
- Fixed position: bottom-6 right-6
- Circular button: w-14 h-14 rounded-full
- Primary color background with MessageCircle icon
- Pulse animation hint for new users
- z-50 to float above content

**Chatbot Panel:**
- **Mobile**: Full screen modal (fixed inset-0)
- **Desktop**: Fixed bottom-right corner, w-96 h-[600px]
- Rounded-t-2xl (mobile) or rounded-2xl (desktop)
- Shadow-2xl elevation
- Framer Motion slide-up animation (from bottom)

**Panel Header:**
- Gradient background (primary brand shades)
- Status indicator: dot + text (Active/Offline)
- Close button (X icon) on right
- Height: h-16

**Chat Area:**
- Scrollable flex-1 container
- Message bubbles: rounded-2xl, p-3, max-w-[80%]
- User messages: bg-primary text-white, self-end
- Bot messages: bg-muted, self-start
- Timestamp: text-xs text-muted-foreground

**Dummy Questions:**
- 4 clickable question cards in grid-cols-2 gap-2
- Border, rounded-lg, p-3, text-sm
- Hover state: bg-accent cursor-pointer
- Examples: "How to apply leave?", "Company policies?", "Benefits info?", "Contact HR?"

**Chat Input Area:**
- Border-top separator
- Input field: rounded-full with px-4
- Send button: circular, primary color
- Delete chat: small icon button with confirmation
- Flex layout: input (flex-1) + buttons

### E. Animations
- **Chatbot Panel**: Framer Motion slide-up from bottom (duration: 0.3s, ease-out)
- **Panel Close**: Slide-down fade-out
- **Button interactions**: Subtle scale on press (scale-95 active state)
- **Theme toggle**: Smooth color transitions (transition-colors duration-200)
- **Card hover**: Transform translateY(-4px) + shadow increase

## Responsiveness Strategy

**Mobile (< 768px):**
- Cards stack vertically (grid-cols-1)
- Chatbot panel covers full screen
- Navbar: compact with hamburger if needed
- Padding: px-4, py-8

**Tablet (768px - 1024px):**
- Cards in 2 columns (grid-cols-2)
- Chatbot panel: 90% width, centered

**Desktop (> 1024px):**
- Cards in 4 columns (grid-cols-4)
- Chatbot panel: fixed w-96 bottom-right
- Generous spacing: px-8, py-16

## Professional HR Theme
- Clean, trustworthy aesthetic
- Corporate blue as primary brand color
- Ample whitespace for readability
- Consistent rounded corners (rounded-lg to rounded-2xl)
- Professional sans-serif typography
- Accessible contrast ratios (WCAG AA)
- Smooth, non-distracting transitions

## Images
**Hero Section**: Not required for this application - focus on immediate functionality with feature cards prominent above the fold.