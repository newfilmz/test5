'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useVideoPlayerStore } from '@/stores/videoPlayerStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { 
  Settings, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Play,
  RotateCcw,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Contrast,
  Zap,
  Accessibility,
  Subtitles,
  Monitor,
  PictureInPicture,
  Palette,
  Type,
  Languages,
  Timer,
  Eye,
  Keyboard
} from 'lucide-react';

export const EnhancedVideoSettings: React.FC = () => {
  const store = useVideoPlayerStore();
  const [showMenu, setShowMenu] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Settings options
  const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  const skipIntervals = [5, 10, 15, 30, 60];
  const volumeBoosts = [1.0, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0];
  
  // Subtitle options
  const subtitleSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
  const subtitleColors = ['White', 'Black', 'Yellow', 'Cyan', 'Magenta', 'Red', 'Green', 'Blue'];
  const subtitleBackgrounds = ['Black', 'White', 'None', 'Gray', 'Transparent'];
  const subtitleFonts = ['sans-serif', 'serif', 'monospace', 'cursive', 'fantasy'];
  const subtitleEdgeStyles = ['none', 'raised', 'depressed', 'uniform', 'dropshadow'];
  const subtitleLanguages = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese', 'Korean', 'Italian', 'Portuguese', 'Russian', 'Arabic', 'Hindi'];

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

  const handlePlaybackRateChange = (rate: number) => {
    store.setPlaybackRate(rate);
    setShowMenu(false);
  };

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

  const renderSubmenu = () => {
    if (!activeSubmenu) return null;

    const submenuContent = {
      // Playback Settings
      playbackSpeed: (
        <div className="space-y-3">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Playback Speed
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {playbackRates.map((rate) => (
              <Button
                key={rate}
                variant={store.playbackRate === rate ? 'default' : 'outline'}
                size="sm"
                onClick={() => handlePlaybackRateChange(rate)}
                className="text-xs"
              >
                {rate}x
              </Button>
            ))}
          </div>
        </div>
      ),

      playbackSettings: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Play className="w-4 h-4" />
            Playback Settings
          </h3>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Autoplay</span>
            <Switch
              checked={store.autoplay}
              onCheckedChange={store.setAutoplay}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Loop</span>
            <Switch
              checked={store.loop}
              onCheckedChange={store.setLoop}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Skip Intro</span>
            <Switch
              checked={store.skipIntro}
              onCheckedChange={store.setSkipIntro}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Annotations</span>
            <Switch
              checked={store.annotations}
              onCheckedChange={store.setAnnotations}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-medium flex items-center gap-2">
              <SkipForward className="w-3 h-3" />
              Skip Interval: {store.skipInterval}s
            </label>
            <Select value={store.skipInterval.toString()} onValueChange={(value) => store.setSkipInterval(parseInt(value))}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {skipIntervals.map((interval) => (
                  <SelectItem key={interval} value={interval.toString()}>{interval}s</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ),

      // Audio Settings
      audioSettings: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Volume2 className="w-4 h-4" />
            Audio Settings
          </h3>
          
          <div className="space-y-2">
            <label className="text-xs font-medium">Volume Boost: {store.volumeBoost}x</label>
            <Select value={store.volumeBoost.toString()} onValueChange={(value) => store.setVolumeBoost(parseFloat(value))}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {volumeBoosts.map((boost) => (
                  <SelectItem key={boost} value={boost.toString()}>{boost}x</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Normalize Audio</span>
            <Switch
              checked={store.normalizeAudio}
              onCheckedChange={store.setNormalizeAudio}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Mono Audio</span>
            <Switch
              checked={store.monoAudio}
              onCheckedChange={store.setMonoAudio}
            />
          </div>
        </div>
      ),

      // Subtitle Settings
      subtitleSettings: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Subtitles className="w-4 h-4" />
            Subtitle Settings
          </h3>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Enabled</span>
            <Switch
              checked={store.subtitlesEnabled}
              onCheckedChange={store.setSubtitlesEnabled}
            />
          </div>
          
          {store.subtitlesEnabled && (
            <>
              <Separator />
              
              <div className="space-y-2">
                <label className="text-xs font-medium flex items-center gap-2">
                  <Languages className="w-3 h-3" />
                  Language
                </label>
                <Select value={store.subtitleLanguage} onValueChange={(value) => handleSubtitleSettingsChange('language', value)}>
                  <SelectTrigger className="h-8 text-xs">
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
                <label className="text-xs font-medium flex items-center gap-2">
                  <Type className="w-3 h-3" />
                  Size
                </label>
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
                <label className="text-xs font-medium flex items-center gap-2">
                  <Palette className="w-3 h-3" />
                  Color
                </label>
                <Select value={store.subtitleColor} onValueChange={(value) => handleSubtitleSettingsChange('color', value)}>
                  <SelectTrigger className="h-8 text-xs">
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
                <label className="text-xs font-medium">Font Size: {store.subtitleFontSize}</label>
                <Slider
                  value={[store.subtitleFontSize]}
                  onValueChange={(value) => handleSubtitleSettingsChange('fontSize', value[0])}
                  min={4}
                  max={12}
                  step={0.5}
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
              
              <div className="space-y-2">
                <label className="text-xs font-medium">Position: {store.subtitlePosition}%</label>
                <Slider
                  value={[store.subtitlePosition]}
                  onValueChange={(value) => handleSubtitleSettingsChange('position', value[0])}
                  min={0}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-medium flex items-center gap-2">
                  <Timer className="w-3 h-3" />
                  Timing: {store.subtitleTiming}s
                </label>
                <Slider
                  value={[store.subtitleTiming]}
                  onValueChange={(value) => handleSubtitleSettingsChange('timing', value[0])}
                  min={1}
                  max={5}
                  step={0.5}
                  className="w-full"
                />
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
                <label className="text-xs font-medium">Font Family</label>
                <Select value={store.subtitleFontFamily} onValueChange={(value) => handleSubtitleSettingsChange('fontFamily', value)}>
                  <SelectTrigger className="h-8 text-xs">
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
            </>
          )}
        </div>
      ),

      // Accessibility Settings
      accessibilitySettings: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Accessibility className="w-4 h-4" />
            Accessibility
          </h3>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">High Contrast</span>
            <Switch
              checked={store.highContrast}
              onCheckedChange={store.setHighContrast}
            />
          </div>
          
          {store.highContrast && (
            <div className="space-y-2 ml-4">
              <label className="text-xs font-medium flex items-center gap-2">
                <Contrast className="w-3 h-3" />
                Intensity: {Math.round(store.highContrastIntensity * 100)}%
              </label>
              <Slider
                value={[store.highContrastIntensity]}
                onValueChange={(value) => store.setHighContrastIntensity(value[0])}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
              />
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Reduced Motion</span>
            <Switch
              checked={store.reducedMotion}
              onCheckedChange={store.setReducedMotion}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Focus Indicator</span>
            <Switch
              checked={store.focusIndicator}
              onCheckedChange={store.setFocusIndicator}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm flex items-center gap-2">
              <Keyboard className="w-4 h-4" />
              Keyboard Shortcuts
            </span>
            <Switch
              checked={store.keyboardShortcuts}
              onCheckedChange={store.setKeyboardShortcuts}
            />
          </div>
        </div>
      ),

      // Display Settings
      displaySettings: (
        <div className="space-y-4">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            Display
          </h3>
          
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground">Picture-in-Picture</h4>
            <div className="flex items-center justify-between">
              <span className="text-sm">Enabled</span>
              <Switch
                checked={store.isPiP}
                onCheckedChange={(checked) => {
                  if (checked) {
                    // This would be handled by the PiP component
                    store.setPiP(true);
                  } else {
                    store.setPiP(false);
                  }
                }}
              />
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted-foreground">Fullscreen</h4>
            <div className="flex items-center justify-between">
              <span className="text-sm">Show Hint</span>
              <Switch
                checked={store.showFullscreenHint}
                onCheckedChange={store.setShowFullscreenHint}
              />
            </div>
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
              onClick={() => setActiveSubmenu(null)}
              className="p-0 h-6 w-6 hover:bg-gray-800"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="text-sm">
              {activeSubmenu === 'playbackSpeed' && 'Playback Speed'}
              {activeSubmenu === 'playbackSettings' && 'Playback Settings'}
              {activeSubmenu === 'audioSettings' && 'Audio Settings'}
              {activeSubmenu === 'subtitleSettings' && 'Subtitle Settings'}
              {activeSubmenu === 'accessibilitySettings' && 'Accessibility'}
              {activeSubmenu === 'displaySettings' && 'Display'}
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
        onClick={() => setShowMenu(!showMenu)}
        className="text-white hover:text-gray-300 p-1 h-auto"
        title="Settings"
      >
        <Settings className="h-5 w-5" />
      </Button>
      
      {showMenu && (
        <div className="absolute bottom-full right-0 mb-2 z-50">
          {activeSubmenu ? (
            renderSubmenu()
          ) : (
            <Card className="w-56 bg-black/95 backdrop-blur-sm border-gray-700 text-white">
              <CardContent className="p-0">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none border-b border-gray-700"
                  onClick={() => setActiveSubmenu('playbackSpeed')}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Playback Speed
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none border-b border-gray-700"
                  onClick={() => setActiveSubmenu('playbackSettings')}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Playback Settings
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none border-b border-gray-700"
                  onClick={() => setActiveSubmenu('audioSettings')}
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  Audio Settings
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none border-b border-gray-700"
                  onClick={() => setActiveSubmenu('subtitleSettings')}
                >
                  <Subtitles className="w-4 h-4 mr-2" />
                  Subtitle Settings
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none border-b border-gray-700"
                  onClick={() => setActiveSubmenu('accessibilitySettings')}
                >
                  <Accessibility className="w-4 h-4 mr-2" />
                  Accessibility
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none"
                  onClick={() => setActiveSubmenu('displaySettings')}
                >
                  <Monitor className="w-4 h-4 mr-2" />
                  Display
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};