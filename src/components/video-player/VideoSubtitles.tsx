'use client';

import React, { useRef, useEffect } from 'react';
import { VideoSubtitlesProps } from '@/types/videoPlayer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Captions, X, ChevronLeft } from 'lucide-react';

export const VideoSubtitles: React.FC<VideoSubtitlesProps> = ({
  enabled,
  language,
  settings,
  onToggle,
  onLanguageChange,
  onSettingsChange,
  showMenu,
  onToggleMenu,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  const subtitleLanguages = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese', 'Korean', 'Italian'];
  const subtitleSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
  const subtitleColors = ['White', 'Black', 'Yellow', 'Cyan', 'Magenta', 'Red', 'Green', 'Blue'];
  const subtitleBackgrounds = ['Black', 'White', 'None', 'Gray', 'Transparent'];
  const subtitleFonts = ['sans-serif', 'serif', 'monospace', 'cursive', 'fantasy'];
  const subtitleEdgeStyles = ['none', 'raised', 'depressed', 'uniform', 'dropshadow'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onToggleMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onToggleMenu]);

  const handleSettingsChange = (key: string, value: any) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="relative" ref={menuRef}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onToggleMenu(!showMenu)}
        className={`text-white hover:text-gray-300 p-1 h-auto ${enabled ? 'text-blue-400' : ''}`}
        title="Subtitles"
      >
        <Captions className="h-5 w-5" />
      </Button>
      
      {showMenu && (
        <Card className="absolute bottom-full right-0 mb-2 w-80 bg-black border-gray-700 text-white z-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center justify-between">
              Subtitles
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleMenu(false)}
                className="p-0 h-6 w-6 hover:bg-gray-800"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Enabled</span>
              <Switch
                checked={enabled}
                onCheckedChange={onToggle}
              />
            </div>
            
            {enabled && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Language</label>
                  <Select value={language} onValueChange={onLanguageChange}>
                    <SelectTrigger className="h-8 text-xs bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subtitleLanguages.map((lang) => (
                        <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Size</label>
                  <Select value={settings.size} onValueChange={(value) => handleSettingsChange('size', value)}>
                    <SelectTrigger className="h-8 text-xs bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subtitleSizes.map((size) => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Color</label>
                  <Select value={settings.color} onValueChange={(value) => handleSettingsChange('color', value)}>
                    <SelectTrigger className="h-8 text-xs bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subtitleColors.map((color) => (
                        <SelectItem key={color} value={color}>{color}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Background</label>
                  <Select value={settings.background} onValueChange={(value) => handleSettingsChange('background', value)}>
                    <SelectTrigger className="h-8 text-xs bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subtitleBackgrounds.map((background) => (
                        <SelectItem key={background} value={background}>{background}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Font Size: {settings.fontSize}</label>
                  <Slider
                    value={[settings.fontSize]}
                    onValueChange={(value) => handleSettingsChange('fontSize', value[0])}
                    min={4}
                    max={12}
                    step={0.5}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Background Opacity: {settings.backgroundOpacity}%</label>
                  <Slider
                    value={[settings.backgroundOpacity]}
                    onValueChange={(value) => handleSettingsChange('backgroundOpacity', value[0])}
                    min={0}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Position: {settings.position}%</label>
                  <Slider
                    value={[settings.position]}
                    onValueChange={(value) => handleSettingsChange('position', value[0])}
                    min={0}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Text Opacity: {settings.textOpacity}%</label>
                  <Slider
                    value={[settings.textOpacity]}
                    onValueChange={(value) => handleSettingsChange('textOpacity', value[0])}
                    min={0}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Font Family</label>
                  <Select value={settings.fontFamily} onValueChange={(value) => handleSettingsChange('fontFamily', value)}>
                    <SelectTrigger className="h-8 text-xs bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subtitleFonts.map((font) => (
                        <SelectItem key={font} value={font}>{font}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium">Edge Style</label>
                  <Select value={settings.edgeStyle} onValueChange={(value) => handleSettingsChange('edgeStyle', value)}>
                    <SelectTrigger className="h-8 text-xs bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subtitleEdgeStyles.map((style) => (
                        <SelectItem key={style} value={style}>{style}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};