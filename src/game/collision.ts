import { GAME_CONFIG } from '../config/gameConfig';
import { ActiveFallingObject } from './types';

export function checkBinCollision(
  obj: ActiveFallingObject,
  binCenterX: number
): boolean {
  if (obj.resolved) return false;

  const binHalfWidth = GAME_CONFIG.binWidth * 0.45;
  const binTopY = GAME_CONFIG.binY + 6;
  const binBottomY = GAME_CONFIG.binY + 46;

  const objBottomY = obj.y + obj.radius * 0.75;
  const objCenterY = obj.y;

  const withinY = objBottomY >= binTopY && objCenterY <= binBottomY;
  const withinX = Math.abs(obj.x - binCenterX) <= binHalfWidth + obj.radius * 0.45;

  return withinX && withinY;
}

export function checkGroundCollision(obj: ActiveFallingObject): boolean {
  if (obj.resolved) return false;
  return obj.y + obj.radius * 0.8 >= GAME_CONFIG.groundY;
}
