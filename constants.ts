import { PropertyDemo } from './types';

export const DEMOS: PropertyDemo[] = [
  {
    id: 'block-layout',
    title: 'Block vs Inline',
    category: 'Layout',
    description: 'Understand the flow of the web: Block elements break lines, Inline elements flow with text, and Inline-Block combines both worlds.',
    defaultHTML: `
<div class="wrapper">
  <div class="box block">Block</div>
  <span class="box inline">Inline</span>
  <div class="box inline-block">Inline-Block</div>
</div>
    `.trim(),
    defaultCSS: `
.wrapper {
  border: 2px dashed #cbd5e1;
  padding: 20px;
}

.box {
  padding: 10px;
  color: white;
  font-family: sans-serif;
  border-radius: 4px;
}

.block {
  display: block;
  background: #3b82f6;
  margin-bottom: 10px;
}

.inline {
  display: inline;
  background: #ec4899;
}

.inline-block {
  display: inline-block;
  background: #10b981;
  width: 150px;
  height: 60px;
  margin-left: 10px;
}
    `.trim()
  },
  {
    id: 'animations',
    title: 'Animations & Keyframes',
    category: 'Effects',
    description: 'Bring elements to life with CSS Animations. Control timeline, duration, easing, and define complex movement patterns with @keyframes.',
    defaultHTML: `
<div class="stage">
  <div class="actor">
    Animate Me
  </div>
</div>
    `.trim(),
    defaultCSS: `
.stage {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8fafc;
  border-radius: 8px;
  overflow: hidden;
}

.actor {
  width: 100px;
  height: 100px;
  background: #6366f1;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  
  /* Animation Shorthand */
  /* name | duration | timing-function | delay | iteration-count | direction */
  animation: bounce 2s infinite ease-in-out;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}
    `.trim()
  },
  {
    id: 'filters',
    title: 'Filters & Blend Modes',
    category: 'Effects',
    description: 'Apply graphical effects like blur or color shift to elements (filter), or to the area behind an element (backdrop-filter).',
    defaultHTML: `
<div class="container">
  <!-- Background Image handled in CSS -->
  <div class="glass-card">
    <h3>Glassmorphism</h3>
    <p>This creates a frosted glass effect using backdrop-filter.</p>
  </div>
</div>
    `.trim(),
    defaultCSS: `
.container {
  height: 400px;
  background-image: url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80');
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
}

.glass-card {
  width: 300px;
  padding: 30px;
  color: white;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  
  /* The Magic */
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px) saturate(180%);
  -webkit-backdrop-filter: blur(10px) saturate(180%);
}
    `.trim()
  },
  {
    id: 'responsive',
    title: 'Responsive & Media Queries',
    category: 'Responsive',
    description: 'Create layouts that adapt to different screen sizes using Media Queries and Breakpoints.',
    defaultHTML: `
<div class="container">
  <div class="card">Item 1</div>
  <div class="card">Item 2</div>
  <div class="card">Item 3</div>
  <div class="card">Item 4</div>
</div>
    `.trim(),
    defaultCSS: `
.container {
  display: grid;
  gap: 10px;
  /* Default (Mobile) */
  grid-template-columns: 1fr;
}

.card {
  background: #3b82f6; /* Blue for Mobile */
  color: white;
  padding: 20px;
  text-align: center;
}

/* Tablet */
@media (min-width: 640px) {
  .container {
    grid-template-columns: 1fr 1fr; /* 2 Columns */
  }
  .card {
    background: #eab308; /* Yellow */
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    grid-template-columns: 1fr 1fr 1fr; /* 3 Columns */
  }
  .card {
    background: #10b981; /* Green */
  }
}
    `.trim()
  },
  {
    id: 'sizing',
    title: 'Sizing (Width & Height)',
    category: 'Layout',
    description: 'Control element dimensions using width, height, min/max constraints, and viewport units.',
    defaultHTML: `
<div class="parent">
  <div class="child">
    Resize the parent to see how I adapt!
  </div>
</div>
    `.trim(),
    defaultCSS: `
.parent {
  width: 100%; /* Resizable in builder */
  border: 2px dashed #94a3b8;
  padding: 10px;
}

.child {
  width: 50%;
  max-width: 300px;
  min-width: 150px;
  height: 100px;
  background-color: #3b82f6;
  color: white;
  padding: 10px;
}
    `.trim()
  },
  {
    id: 'spacing',
    title: 'Spacing (Box Model)',
    category: 'Layout',
    description: 'Master the CSS Box Model: Control element dimensions with Margin, Border, Padding, and Content.',
    defaultHTML: `
<div class="container">
  <div class="box">
    Content Box
  </div>
</div>`.trim(),
    defaultCSS: `
.container {
  border: 1px dashed #cbd5e1;
  padding: 20px;
  display: flex;
  justify-content: center;
}

.box {
  width: 200px;
  height: 100px;
  padding: 20px;
  border: 4px solid #3b82f6;
  margin: 20px;
  background-color: #e0f2fe;
  box-sizing: content-box; /* Try border-box */
  
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0369a1;
  font-weight: bold;
}`.trim()
  },
  {
    id: 'flexbox',
    title: 'Flexbox (display: flex)',
    category: 'Layout',
    description: 'Flexbox is a one-dimensional layout method for laying out items in rows or columns.',
    defaultHTML: `
<div class="container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
    `.trim(),
    defaultCSS: `
.container {
  display: flex;
  /* Try changing to: center, flex-end, space-between */
  justify-content: space-between; 
  /* Try changing to: center, flex-end, stretch */
  align-items: center; 
  height: 200px;
  background: #1e293b;
  padding: 10px;
  border-radius: 8px;
}

.item {
  width: 60px;
  height: 60px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: bold;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-family: sans-serif;
}
    `.trim()
  },
  {
    id: 'grid',
    title: 'Grid Layout (display: grid)',
    category: 'Layout',
    description: 'CSS Grid Layout offers a grid-based layout system, with rows and columns, making it easier to design web pages without having to use floats and positioning.',
    defaultHTML: `
<div class="grid-container">
  <div class="box header">Header</div>
  <div class="box sidebar">Sidebar</div>
  <div class="box content">Main Content</div>
  <div class="box footer">Footer</div>
</div>
    `.trim(),
    defaultCSS: `
.grid-container {
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-template-rows: auto 1fr auto;
  gap: 10px;
  height: 300px;
  color: white;
  font-family: sans-serif;
}

.box {
  padding: 20px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header {
  grid-column: 1 / -1; /* Span all columns */
  background: #6366f1;
}

.sidebar {
  background: #ec4899;
}

.content {
  background: #10b981;
}

.footer {
  grid-column: 1 / -1;
  background: #f59e0b;
}
    `.trim()
  },
  {
    id: 'selectors',
    title: 'Basic Selectors',
    category: 'Selectors',
    description: 'Master CSS Selectors: Learn how to target elements by Tag, Class, ID, Attributes, and their relationships (Child, Descendant, Sibling).',
    defaultHTML: `
<div id="app">
  <h1 class="title">Hello World</h1>
  <p class="text">Paragraph 1</p>
  <p class="text highlight">Paragraph 2</p>
</div>
    `.trim(),
    defaultCSS: `
/* Tag Selector */
p {
  color: blue;
}

/* Class Selector */
.highlight {
  background: yellow;
}

/* ID Selector */
#app {
  border: 1px solid black;
}
    `.trim()
  },
  {
    id: 'pseudo',
    title: 'Pseudo-classes & Elements',
    category: 'Selectors',
    description: 'Target elements based on state (hover, active), structural position (nth-child), or create virtual elements (before, after).',
    defaultHTML: `
<!-- Structural Demo -->
<ul class="list">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <li>Item 4</li>
</ul>

<!-- State Demo -->
<button class="btn">Hover Me</button>

<!-- Element Demo -->
<div class="card">Card Content</div>
    `.trim(),
    defaultCSS: `
/* Structural */
.list li:nth-child(even) {
  background: #e0f2fe;
}

/* State */
.btn:hover {
  transform: translateY(-2px);
  background: #2563eb;
}

/* Elements */
.card::before {
  content: '★';
  color: #f59e0b;
  margin-right: 8px;
}
    `.trim()
  },
  {
    id: 'priority',
    title: 'Cascade & Priority',
    category: 'Priority',
    description: 'Learn how CSS decides which styles to apply when multiple rules compete (Inline vs Internal vs External).',
    defaultHTML: `<!-- The browser chooses styles based on specificity and origin -->
<div class="target-box" style="background-color: orange;">
  Inline Style Wins
</div>`,
    defaultCSS: `/* External CSS File */
.target-box {
  background-color: blue;
}

/* Internal CSS (in <head>) */
.target-box {
  background-color: green;
}`.trim()
  },
  {
    id: 'typography',
    title: 'Typography',
    category: 'Typography',
    description: 'Explore the art of styling text on the web, including fonts, weights, spacing, and decoration.',
    defaultHTML: `
<div class="text-block">
  <h1 class="title">Modern CSS</h1>
  <p class="subtitle">Styling text for the web</p>
  <p class="body">
    Typography is the art and technique of arranging type to make written language legible, readable, and appealing when displayed.
  </p>
</div>
    `.trim(),
    defaultCSS: `
.text-block {
  max-width: 400px;
  font-family: sans-serif;
}

.title {
  font-size: 3rem;
  font-weight: 800;
  color: transparent;
  background: linear-gradient(to right, #3b82f6, #8b5cf6);
  -webkit-background-clip: text;
  background-clip: text;
  margin: 0;
  line-height: 1.1;
  letter-spacing: -0.05em;
}

.subtitle {
  font-size: 1.25rem;
  color: #64748b;
  font-weight: 500;
  margin-top: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.body {
  margin-top: 20px;
  line-height: 1.6;
  color: #334155;
  text-align: justify;
}
    `.trim()
  },
  {
    id: 'background',
    title: 'Backgrounds & Gradients',
    category: 'Effects',
    description: 'Control the background of elements using solid colors, gradients, or images.',
    defaultHTML: `<div class="bg-demo">Content</div>`,
    defaultCSS: `
.bg-demo {
  width: 100%;
  height: 300px;
  background-color: #f0f9ff;
  background-image: linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 24px;
}
    `.trim()
  },
  {
    id: 'positioning',
    title: 'Positioning',
    category: 'Positioning',
    description: 'The position property specifies the type of positioning method used for an element (static, relative, fixed, absolute, or sticky).',
    defaultHTML: `
<div class="parent">
  Parent (Relative)
  <div class="child">Child (Absolute)</div>
</div>
    `.trim(),
    defaultCSS: `
.parent {
  position: relative;
  width: 300px;
  height: 300px;
  background: #334155;
  border-radius: 12px;
  padding: 20px;
  color: #94a3b8;
  font-family: sans-serif;
}

.child {
  position: absolute;
  /* Try changing these values */
  bottom: 20px;
  right: 20px;
  
  width: 100px;
  height: 100px;
  background: #fb7185;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
  text-align: center;
  font-weight: bold;
}
    `.trim()
  },
  {
    id: 'transform',
    title: 'Transforms & Hover',
    category: 'Effects',
    description: 'The transform property lets you rotate, scale, skew, or translate an element.',
    defaultHTML: `
<div class="card">
  <div class="content">
    Hover Me
  </div>
</div>
    `.trim(),
    defaultCSS: `
.card {
  width: 200px;
  height: 280px;
  perspective: 1000px;
}

.content {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: bold;
  font-family: sans-serif;
  cursor: pointer;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.card:hover .content {
  /* Try: rotateY(180deg) or scale(1.1) */
  transform: rotateX(20deg) rotateY(20deg) scale(1.05);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
    `.trim()
  },
  {
    id: 'box-shadow',
    title: 'Box Shadows',
    category: 'Effects',
    description: 'The box-shadow property attaches one or more shadows to an element.',
    defaultHTML: `
<div class="wrapper">
  <div class="soft-shadow">Soft</div>
  <div class="hard-shadow">Hard</div>
  <div class="glow">Glow</div>
</div>
    `.trim(),
    defaultCSS: `
.wrapper {
  display: flex;
  gap: 40px;
  align-items: center;
}

div[class] {
  width: 100px;
  height: 100px;
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #475569;
  font-family: sans-serif;
  font-weight: bold;
}

.soft-shadow {
  /* offset-x | offset-y | blur-radius | color */
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.hard-shadow {
  box-shadow: 8px 8px 0px 0px #0f172a;
  border: 2px solid #0f172a;
}

.glow {
  background: #1e293b;
  color: #38bdf8;
  box-shadow: 0 0 20px 5px rgba(56, 189, 248, 0.5);
}
    `.trim()
  }
];