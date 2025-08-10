'use client';

import React, { useState, useRef, useEffect } from 'react';
import { VideoSettingsProps, SubtitleSettings } from '@/types/videoPlayer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Settings, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const VideoSettings: React.FC<VideoSettingsProps> = ({
  playbackRate,
  onPlaybackRateChange,
  subtitlesEnabled,
  onSubtitlesToggle,
  subtitleSettings,
  onSubtitleSettingsChange,
  autoplay,
  onAutoplayChange,
  loop,
  onLoopChange,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  const subtitleSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
  const subtitleColors = ['White', 'Black', 'Yellow', 'Cyan', 'Magenta'];
  const subtitleBackgrounds = ['Black', 'White', 'None', 'Gray'];
  const subtitleFonts = ['sans-serif', 'serif', 'monospace', 'cursive'];
  const subtitleEdgeStyles = ['none', 'raised', 'depressed', 'uniform', 'dropshadow'];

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
    onPlaybackRateChange(rate);
    setShowMenu(false);
  };

  const handleSubtitleSettingsChange = (key: keyof SubtitleSettings, value: any) => {
    onSubtitleSettingsChange({
      ...subtitleSettings,
      [key]: value,
    });
  };

  const renderSubmenu = () => {
    if (!activeSubmenu) return null;

    const submenuContent = {
      playback: (
        <div className="space-y-2">
          <h3 className="text-sm font-medium mb-2">Playback Speed</h3>
          <div className="grid grid-cols-2 gap-2">
            {playbackRates.map((rate) => (
              <Button
                key={rate}
                variant={playbackRate === rate ? 'default' : 'outline'}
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
      subtitles: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Subtitles</span>
            <Switch
              checked={subtitlesEnabled}
              onCheckedChange={onSubtitlesToggle}
            />
          </div>
          
          {subtitlesEnabled && (
            <>
              <div className="space-y-2">
                <label className="text-xs font-medium">Language</label>
                <Select value={subtitleSettings.language} onValueChange={(value) => handleSubtitleSettingsChange('language', value)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Spanish">Spanish</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="German">German</SelectItem>
                    <SelectItem value="Japanese">Japanese</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-medium">Size</label>
                <Select value={subtitleSettings.size} onValueChange={(value) => handleSubtitleSettingsChange('size', value)}>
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
                <Select value={subtitleSettings.color} onValueChange={(value) => handleSubtitleSettingsChange('color', value)}>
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
                <Select value={subtitleSettings.background} onValueChange={(value) => handleSubtitleSettingsChange('background', value)}>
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
                <label className="text-xs font-medium">Font Size: {subtitleSettings.fontSize}</label>
                <Slider
                  value={[subtitleSettings.fontSize]}
                  onValueChange={(value) => handleSubtitleSettingsChange('fontSize', value[0])}
                  min={4}
                  max={12}
                  step={0.5}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-medium">Background Opacity: {subtitleSettings.backgroundOpacity}%</label>
                <Slider
                  value={[subtitleSettings.backgroundOpacity]}
                  onValueChange={(value) => handleSubtitleSettingsChange('backgroundOpacity', value[0])}
                  min={0}
                  max={100}
                  step={10}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>
      ),
      playbackSettings: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Autoplay</span>
            <Switch
              checked={autoplay}
              onCheckedChange={onAutoplayChange}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Loop</span>
            <Switch
              checked={loop}
              onCheckedChange={onLoopChange}
            />
          </div>
        </div>
      ),
    };

    return (
      <Card className="w-64 bg-black border-gray-700 text-white">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveSubmenu(null)}
              className="p-0 h-6 w-6"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="text-sm">
              {activeSubmenu === 'playback' && 'Playback Speed'}
              {activeSubmenu === 'subtitles' && 'Subtitles'}
              {activeSubmenu === 'playbackSettings' && 'Playback Settings'}
            </CardTitle>
            <div className="w-6" />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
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
      >
        <Settings className="h-5 w-5" />
      </Button>
      
      {showMenu && (
        <div className="absolute bottom-full right-0 mb-2 z-50">
          {activeSubmenu ? (
            renderSubmenu()
          ) : (
            <Card className="w-48 bg-black border-gray-700 text-white">
              <CardContent className="p-0">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none"
                  onClick={() => setActiveSubmenu('playback')}
                >
                  Playback Speed
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none"
                  onClick={() => setActiveSubmenu('subtitles')}
                >
                  Subtitles
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left text-sm hover:bg-gray-800 rounded-none"
                  onClick={() => setActiveSubmenu('playbackSettings')}
                >
                  Playback Settings
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};