# 🗓 Interactive Wall Calendar - Frontend Challenge

A beautifully polished, physical-aesthetic calendar component built with Next.js, React, and TailwindCSS. 

🚀 **[View the Live Demo here](https://frontend-ofg3.vercel.app/)**
🎥 **[Watch the Loom walkthrough here](https://drive.google.com/file/d/1lpBKAUqdxTRJ--hro9vqP0mmJMjCC6SD/view?usp=sharing)**

## 🎨 Features & Technical Choices
- **Zero Absolute Magic Numbers**: Implemented with fluid grid shapes rather than brittle pixel constraints.
- **Bi-Directional Range Selection**: Logic uses custom hooks (`useDateRange`) enabling seamless dragging backward or forwards in time.
- **Enterprise-Grade Architecture**: Logic is cleanly extracted out into custom React Hooks for single responsibility rendering, separated cleanly from view-layer components (`DateCellGridPoint`, `MeticulousNotebookLines`).
- **Tactile UI Sensibility**: Highly-customised raw CSS linear gradients form photorealistic metallic binding coils overlapping cleanly separated SVG geometry matching physical product. Local storage seamlessly hooks to general journaling spaces.

## 💻 Running Locally

Clone the repository and jump right into the calendar flow:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
npm install
npm run dev
