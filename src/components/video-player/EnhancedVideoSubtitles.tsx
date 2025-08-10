'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useVideoPlayerStore } from '@/stores/videoPlayerStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Captions, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Minus,
  Palette,
  Type,
  Languages,
  Timer,
  Move,
  Eye,
  Download,
  Upload
} from 'lucide-react';

interface SubtitleTrack {
  id: string;
  language: string;
  label: string;
  url?: string;
  isDefault?: boolean;
}

export const EnhancedVideoSubtitles: React.FC = () => {
  const store = useVideoPlayerStore();
  const [showMenu, setShowMenu] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [customTracks, setCustomTracks] = useState<SubtitleTrack[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);

  // Available subtitle tracks (including custom ones)
  const subtitleTracks: SubtitleTrack[] = [
    { id: 'en', language: 'English', label: 'English', isDefault: true },
    { id: 'es', language: 'Spanish', label: 'Español' },
    { id: 'fr', language: 'French', label: 'Français' },
    { id: 'de', language: 'German', label: 'Deutsch' },
    { id: 'ja', language: 'Japanese', label: '日本語' },
    { id: 'zh', language: 'Chinese', label: '中文' },
    { id: 'ko', language: 'Korean', label: '한국어' },
    { id: 'it', language: 'Italian', label: 'Italiano' },
    { id: 'pt', language: 'Portuguese', label: 'Português' },
    { id: 'ru', language: 'Russian', label: 'Русский' },
    { id: 'ar', language: 'Arabic', label: 'العربية' },
    { id: 'hi', language: 'Hindi', label: 'हिन्दी' },
    ...customTracks
  ];

  // Subtitle customization options
  const subtitleSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
  const subtitleColors = ['White', 'Black', 'Yellow', 'Cyan', 'Magenta', 'Red', 'Green', 'Blue', 'Orange', 'Pink'];
  const subtitleBackgrounds = ['Black', 'White', 'None', 'Gray', 'Transparent', 'Semi-transparent Black', 'Semi-transparent White'];
  const subtitleFonts = ['sans-serif', 'serif', 'monospace', 'cursive', 'fantasy', 'Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana'];
  const subtitleEdgeStyles = ['none', 'raised', 'depressed', 'uniform', 'dropshadow', 'outline'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
        setActiveSubmenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSubtitleSettingsChange = (key: string, value: any) => {
    switch (key) {
      case 'language':
        store.setSubtitleLanguage(value);
        break;
      case 'size':
        store.setSubtitleSize(value);
        break;
      case 'color':
        store.setSubtitleColor(value);
        break;
      case 'background':
        store.setSubtitleBackground(value);
        break;
      case 'fontSize':
        store.setSubtitleFontSize(value);
        break;
      case 'backgroundOpacity':
        store.setSubtitleBackgroundOpacity(value);
        break;
      case 'position':
        store.setSubtitlePosition(value);
        break;
      case 'timing':
        store.setSubtitleTiming(value);
        break;
      case 'fontFamily':
        store.setSubtitleFontFamily(value);
        break;
      case 'textOpacity':
        store.setSubtitleTextOpacity(value);
        break;
      case 'edgeStyle':
        store.setSubtitleEdgeStyle(value);
        break;
    }
  };

  const handleAddCustomTrack = () => {
    const newTrack: SubtitleTrack = {
      id: `custom-${Date.now()}`,
      language: 'Custom',
      label: `Custom Track ${customTracks.length + 1}`,
    };
    setCustomTracks([...customTracks, newTrack]);
  };

  const handleRemoveCustomTrack = (trackId: string) => {
    setCustomTracks(customTracks.filter(track => track.id !== trackId));
  };

  const renderSubmenu = () => {
    if (!activeSubmenu) return null;

    const submenuContent = {
      main: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium flex items-center gap-2">
              <Captions className="w-4 h-4" />
              Subtitles
            </span>
            <Switch
              checked={store.subtitlesEnabled}
              onCheckedChange={store.setSubtitlesEnabled}
            />
          </div>
          
          {store.subtitlesEnabled && (
            <>
              <Separator />
              
              <div className="space-y-3">
                <h4 className="text-xs font-medium text-muted-foreground">Available Tracks</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {subtitleTracks.map((track) => (
                    <div key={track.id} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{track.label}</span>
                        {track.isDefault && <Badge variant="secondary" className="text-xs">Default</Badge>}
                        {track.id.startsWith('custom-') && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveCustomTrack(track.id)}
                            className="p-0 h-4 w-4 text-red-400 hover:text-red-300"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                      <Button
                        variant={store.subtitleLanguage === track.language ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleSubtitleSettingsChange('language', track.language)}
                        className="text-xs"
                      >
                        Select
                      </Button>
                    </div>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAddCustomTrack}
                  className="w-full text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add Custom Track
                </Button>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSubmenu('appearance')}
                  className="text-xs justify-start"
                >
                  <Palette className="w-3 h-3 mr-1" />
                  Appearance
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSubmenu('positioning')}
                  className="text-xs justify-start"
                >
                  <Move className="w-3 h-3 mr-1" />
                  Positioning
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSubmenu('timing')}
                  className="text-xs justify-start"
                >
                  <Timer className="w-3 h-3 mr-1" />
                  Timing
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSubmenu('advanced')}
                  className="text-xs justify-start"
                >
                  <Type className="w-3 h-3 mr-1" />
                  Advanced
                </Button>
              </div>
            </>
          )}
        </div>
      ),

      appearance: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Appearance
          </h3>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Size</label>
            <Select value={store.subtitleSize} onValueChange={(value) => handleSubtitleSettingsChange('size', value)}>
              <SelectTrigger className="h-8 text-xs">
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
            <Select value={store.subtitleColor} onValueChange={(value) => handleSubtitleSettingsChange('color', value)}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {subtitleColors.map((color) => (
                  <SelectItem key={color} value={color}>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full border" 
                        style={{ backgroundColor: color.toLowerCase() }}
                      />
                      {color}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Background</label>
            <Select value={store.subtitleBackground} onValueChange={(value) => handleSubtitleSettingsChange('background', value)}>
              <SelectTrigger className="h-8 text-xs">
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
            <label className="text-xs font-medium">Text Opacity: {store.subtitleTextOpacity}%</label>
            <Slider
              value={[store.subtitleTextOpacity]}
              onValueChange={(value) => handleSubtitleSettingsChange('textOpacity', value[0])}
              min={0}
              max={100}
              step={10}
              className="w-full"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Background Opacity: {store.subtitleBackgroundOpacity}%</label>
            <Slider
              value={[store.subtitleBackgroundOpacity]}
              onValueChange={(value) => handleSubtitleSettingsChange('backgroundOpacity', value[0])}
              min={0}
              max={100}
              step={10}
              className="w-full"
            />
          </div>
        </div>
      ),

      positioning: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Move className="w-4 h-4" />
            Positioning
          </h3>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Vertical Position: {store.subtitlePosition}%</label>
            <Slider
              value={[store.subtitlePosition]}
              onValueChange={(value) => handleSubtitleSettingsChange('position', value[0])}
              min={0}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Top</span>
              <span>Bottom</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSubtitleSettingsChange('position', 20)}
              className="text-xs"
            >
              Top
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSubtitleSettingsChange('position', 54)}
              className="text-xs"
            >
              Middle
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSubtitleSettingsChange('position', 80)}
              className="text-xs"
            >
              Bottom
            </Button>
          </div>
        </div>
      ),

      timing: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Timer className="w-4 h-4" />
            Timing
          </h3>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Display Duration: {store.subtitleTiming}s</label>
            <Slider
              value={[store.subtitleTiming]}
              onValueChange={(value) => handleSubtitleSettingsChange('timing', value[0])}
              min={1}
              max={5}
              step={0.5}
              className="w-full"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSubtitleSettingsChange('timing', 1)}
              className="text-xs"
            >
              Fast (1s)
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSubtitleSettingsChange('timing', 3)}
              className="text-xs"
            >
              Normal (3s)
            </Button>
          </div>
        </div>
      ),

      advanced: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Type className="w-4 h-4" />
            Advanced
          </h3>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Font Size: {store.subtitleFontSize}</label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSubtitleSettingsChange('fontSize', Math.max(4, store.subtitleFontSize - 0.5))}
                className="p-0 h-6 w-6"
              >
                <Minus className="w-3 h-3" />
              </Button>
              <Slider
                value={[store.subtitleFontSize]}
                onValueChange={(value) => handleSubtitleSettingsChange('fontSize', value[0])}
                min={4}
                max={12}
                step={0.5}
                className="flex-1"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSubtitleSettingsChange('fontSize', Math.min(12, store.subtitleFontSize + 0.5))}
                className="p-0 h-6 w-6"
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Font Family</label>
            <Select value={store.subtitleFontFamily} onValueChange={(value) => handleSubtitleSettingsChange('fontFamily', value)}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {subtitleFonts.map((font) => (
                  <SelectItem key={font} value={font} style={{ fontFamily: font }}>
                    {font}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Edge Style</label>
            <Select value={store.subtitleEdgeStyle} onValueChange={(value) => handleSubtitleSettingsChange('edgeStyle', value)}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {subtitleEdgeStyles.map((style) => (
                  <SelectItem key={style} value={style}>{style}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              className="text-xs flex-1"
            >
              <Download className="w-3 h-3 mr-1" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs flex-1"
            >
              <Upload className="w-3 h-3 mr-1" />
              Import
            </Button>
          </div>
        </div>
      ),
    };

    return (
      <Card className="w-80 bg-black/95 backdrop-blur-sm border-gray-700 text-white">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveSubmenu(activeSubmenu === 'main' ? null : 'main')}
              className="p-0 h-6 w-6 hover:bg-gray-800"
            >
              {activeSubmenu === 'main' ? <X className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
            <CardTitle className="text-sm">
              {activeSubmenu === 'main' && 'Subtitles'}
              {activeSubmenu === 'appearance' && 'Appearance'}
              {activeSubmenu === 'positioning' && 'Positioning'}
              {activeSubmenu === 'timing' && 'Timing'}
              {activeSubmenu === 'advanced' && 'Advanced'}
            </CardTitle>
            <div className="w-6" />
          </div>
        </CardHeader>
        <CardContent className="pt-0 max-h-96 overflow-y-auto">
          {submenuContent[activeSubmenu as keyof typeof submenuContent]}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="relative" ref={menuRef}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setShowMenu(!showMenu);
          setActiveSubmenu('main');
        }}
        className={`text-white hover:text-gray-300 p-1 h-auto ${store.subtitlesEnabled ? 'text-blue-400' : ''}`}
        title="Subtitles"
      >
        <Captions className="h-5 w-5" />
      </Button>
      
      {showMenu && (
        <div className="absolute bottom-full right-0 mb-2 z-50">
          {renderSubmenu()}
        </div>
      )}
    </div>
  );
};