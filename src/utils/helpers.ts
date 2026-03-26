/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const formatDate = (timestamp: number) => {
  const date = new Date(timestamp);
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const day = days[date.getDay()];
  const time = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${day} ${time}`;
};

export const getRiskColor = (score: number) => {
  if (score < 30) return 'text-teal-400';
  if (score < 70) return 'text-orange-400';
  return 'text-red-400';
};

export const getRiskBgColor = (score: number) => {
  if (score < 30) return 'bg-teal-400';
  if (score < 70) return 'bg-orange-400';
  return 'bg-red-400';
};

export const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
};
