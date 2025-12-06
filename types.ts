
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


export interface Artwork {
  id: string;
  title: string;
  medium: string; 
  image: string;
  year: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  GALLERY = 'gallery', 
  PROCESS = 'process', 
  COLLECT = 'collect', 
}
