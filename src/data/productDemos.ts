export const PRODUCT_DEMO_VIDEOS: Record<string, string> = {
  'gear-shifter-fidget': '/assets/animations/gear-shifter-fidget.mp4',
  'expandable-wand': '/assets/animations/expandable-wand.mp4',
};

export const productDemoVideo = (productId: string): string | undefined =>
  PRODUCT_DEMO_VIDEOS[productId];
