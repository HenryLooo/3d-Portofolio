// Shared scroll state between the DOM scroll container and the Canvas.
// HtmlOverlay writes `target` on scroll events.
// CameraRig applies damping each frame: offset lerps toward target.
export const scrollState = { offset: 0, target: 0 };
