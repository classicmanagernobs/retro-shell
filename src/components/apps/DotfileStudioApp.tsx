import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2, Terminal } from 'lucide-react';
import { generateAllDotfiles, generateInstallScript } from '../../core/dotfiles';
import { RetroTheme, RiceConfig } from '../../core/themes';

interface DotfileStudioAppProps {
  theme: RetroTheme;
  config: RiceConfig;
  onNotify: (title: string, body: string) => void;
}

export const DotfileStudioApp: React.FC<DotfileStudioAppProps> = ({
  theme,
  config,
  onNotify,
}) => {
  const dotfiles = useMemo(() => generateAllDotfiles(config), [config]);
  const [selectedId, setSelectedId] = useState<string>(dotfiles[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile = dotfiles.find((d) => d.id === selectedId) ?? dotfiles[0];
  const c = theme.colors;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedId(activeFile.id);
      onNotify('Copied Dotfile', `${activeFile.path} copied to clipboard.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify('Copy Ready', `Select text inside ${activeFile.label} to copy.`);
    }
  };

  const triggerDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadSingle = () => {
    triggerDownload(activeFile.label, activeFile.content);
    onNotify('Downloaded Config', `Saved ${activeFile.label} for ${theme.name}.`);
  };

  const handleDownloadBundle = () => {
    const script = generateInstallScript(config);
    triggerDownload('retro-dots-hyprland.sh', script);
    onNotify(
      'Installer Exported',
      `retro-dots-hyprland.sh generated for ${theme.name}.`
    );
  };

  return (
    <div className="flex h-full flex-col sm:flex-row" style={{ backgroundColor: c.bg, color: c.text }}>
      {/* File Tree Sidebar */}
      <div
        className="flex w-full shrink-0 flex-row overflow-x-auto border-b sm:w-52 sm:flex-col sm:border-r sm:border-b-0"
        style={{ backgroundColor: c.surface, borderColor: c.border }}
      >
        <div
          className="hidden sm:flex items-center gap-2 border-b px-3 py-2 text-xs font-semibold"
          style={{ borderColor: c.border, color: c.textMuted }}
        >
          <FileCode2 className="h-3.5 w-3.5" style={{ color: c.accent }} aria-hidden="true" />
          <span>~/.config overrides</span>
        </div>

        <div className="flex flex-1 flex-row sm:flex-col p-1.5 gap-1">
          {dotfiles.map((entry) => {
            const isSelected = entry.id === activeFile.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedId(entry.id)}
                className="flex flex-col items-start border px-2.5 py-1.5 text-left transition-colors shrink-0 sm:shrink"
                style={{
                  backgroundColor: isSelected ? c.accent : 'transparent',
                  color: isSelected ? c.accentFg : c.text,
                  borderColor: isSelected ? c.borderActive : 'transparent',
                  borderRadius: 'var(--retro-radius)',
                }}
              >
                <span className="font-terminal text-xs font-semibold whitespace-nowrap">
                  {entry.label}
                </span>
                <span
                  className="hidden sm:block w-full truncate text-[10px]"
                  style={{ opacity: isSelected ? 0.9 : 0.7 }}
                >
                  {entry.path}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex flex-col gap-1.5 border-t p-2" style={{ borderColor: c.border }}>
          <button
            type="button"
            onClick={handleDownloadBundle}
            className="flex w-full items-center justify-center gap-1.5 border px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
            style={{
              backgroundColor: c.accent,
              color: c.accentFg,
              borderColor: c.borderActive,
              borderRadius: 'var(--retro-radius)',
            }}
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export .sh Bundle</span>
          </button>
          <a
            href="/dots-hyprland-retro.tar.gz"
            download="dots-hyprland-retro.tar.gz"
            className="flex w-full items-center justify-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-90"
            style={{
              backgroundColor: c.bg,
              color: c.secondary,
              borderColor: c.border,
              borderRadius: 'var(--retro-radius)',
            }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Full Repo (.tar.gz)</span>
          </a>
        </div>
      </div>

      {/* Code Viewer */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
          style={{ backgroundColor: c.surfaceAlt, borderColor: c.border }}
        >
          <div className="min-w-0">
            <div className="truncate font-terminal text-xs font-semibold" style={{ color: c.accent }}>
              {activeFile.path}
            </div>
            <div className="truncate text-[11px]" style={{ color: c.textMuted }}>
              {activeFile.description}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 border px-2.5 py-1 text-xs font-medium whitespace-nowrap"
              style={{
                backgroundColor: c.surface,
                borderColor: c.border,
                color: c.text,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              {copiedId === activeFile.id ? (
                <>
                  <Check className="h-3.5 w-3.5" style={{ color: c.success }} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadSingle}
              className="flex items-center gap-1 border px-2.5 py-1 text-xs font-medium whitespace-nowrap"
              style={{
                backgroundColor: c.surface,
                borderColor: c.border,
                color: c.text,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save File</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBundle}
              className="sm:hidden flex items-center gap-1 border px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
              style={{
                backgroundColor: c.accent,
                borderColor: c.borderActive,
                color: c.accentFg,
                borderRadius: 'var(--retro-radius)',
              }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export .sh</span>
            </button>
          </div>
        </div>

        <pre
          className="retro-scroll flex-1 overflow-auto p-3 font-terminal text-xs leading-relaxed"
          style={{ backgroundColor: c.termBg, color: c.termFg }}
        >
          {activeFile.content}
        </pre>
      </div>
    </div>
  );
};
