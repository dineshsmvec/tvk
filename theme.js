const fs = require("fs");
const path = require("path");

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, "utf8");
    
    // Backgrounds
    content = content.replace(/bg-slate-950/g, "bg-slate-50");
    content = content.replace(/bg-slate-900\/50/g, "bg-white/80");
    content = content.replace(/bg-slate-900\/60/g, "bg-white/90");
    content = content.replace(/bg-slate-900/g, "bg-white");
    content = content.replace(/bg-slate-800\/80/g, "bg-slate-100");
    content = content.replace(/bg-slate-800\/50/g, "bg-slate-50");
    content = content.replace(/bg-slate-800/g, "bg-slate-100");
    content = content.replace(/bg-slate-700/g, "bg-white");
    
    // Texts
    content = content.replace(/text-slate-200/g, "text-slate-800");
    content = content.replace(/text-slate-300/g, "text-slate-700");
    content = content.replace(/text-slate-400/g, "text-slate-600");
    content = content.replace(/text-slate-500/g, "text-slate-400");
    content = content.replace(/text-white/g, "text-slate-900");
    content = content.replace(/text-slate-100/g, "text-slate-900");
    
    // Borders
    content = content.replace(/border-slate-800\/50/g, "border-slate-200");
    content = content.replace(/border-slate-800/g, "border-slate-200");
    content = content.replace(/border-slate-700\/50/g, "border-slate-200");
    content = content.replace(/border-slate-700/g, "border-slate-200");
    content = content.replace(/border-slate-600/g, "border-slate-300");
    content = content.replace(/darkUiLine\/50/g, "slate-200");
    content = content.replace(/border-darkUiLine/g, "border-slate-200");
    
    // Recharts
    content = content.replace(/#0f172a/g, "#ffffff");
    content = content.replace(/#334155/g, "#e2e8f0"); // grid lines
    content = content.replace(/#e2e8f0/g, "#1e293b"); // tooltip text
    content = content.replace(/#94a3b8/g, "#64748b"); // axes
    content = content.replace(/rgba\(51, 65, 85, 0.5\)/g, "rgba(226, 232, 240, 1)");

    // Hovers
    content = content.replace(/hover:bg-slate-800\/50/g, "hover:bg-slate-100");
    content = content.replace(/hover:bg-slate-800/g, "hover:bg-slate-100");
    content = content.replace(/hover:bg-slate-700/g, "hover:bg-slate-200");
    content = content.replace(/hover:text-slate-200/g, "hover:text-slate-900");
    content = content.replace(/hover:text-white/g, "hover:text-slate-900");
    
    // Specific fixes
    content = content.replace(/bg-slate-50\/80/g, "bg-white/80");

    fs.writeFileSync(filePath, content, "utf8");
}

function traverse(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
        const full = path.join(dir, f);
        if (fs.statSync(full).isDirectory()) traverse(full);
        else if (f.endsWith(".jsx") || f.endsWith(".css")) replaceInFile(full);
    }
}
traverse("src");
