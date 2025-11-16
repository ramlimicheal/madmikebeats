import React from 'react';

export const ShineBorder: React.FC<{ shineColor?: [string, string, string] }> = ({
  shineColor = ['#A07CFE', '#FE8FB5', '#FFBE7B'],
}) => {
  return (
    <div
      className="shine-border"
      style={
        {
          '--shine-color-1': shineColor[0],
          '--shine-color-2': shineColor[1],
          '--shine-color-3': shineColor[2],
        } as React.CSSProperties
      }
    />
  );
};