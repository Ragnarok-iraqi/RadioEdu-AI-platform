
declare global {
  interface Window {
    cornerstone: any;
    cornerstoneMath: any;
    cornerstoneTools: any;
    cornerstoneWADOImageLoader: any;
    dicomParser: any;
    Hammer: any;
  }
}

let isInitialized = false;

export default function initCornerstone() {
  if (isInitialized) return;

  const {
    cornerstone,
    cornerstoneMath,
    cornerstoneTools,
    cornerstoneWADOImageLoader,
    dicomParser,
    Hammer
  } = window;

  if (!cornerstone || !cornerstoneWADOImageLoader) {
    console.error('❌ Cornerstone libraries not found in window object');
    return;
  }

  // 1. ربط المكتبات الخارجية بالمحرك
  cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
  cornerstoneWADOImageLoader.external.dicomParser = dicomParser;
  
  cornerstoneTools.external.cornerstone = cornerstone;
  cornerstoneTools.external.Hammer = Hammer;
  cornerstoneTools.external.cornerstoneMath = cornerstoneMath;

  // 2. إعداد الـ Web Workers عبر CDN لضمان تحميل أجزاء فك التشفير (Codecs)
  const config = {
    maxWebWorkers: navigator.hardwareConcurrency || 1,
    startWebWorkersOnDemand: true,
    webWorkerPath: 'https://cdn.jsdelivr.net/npm/cornerstone-wado-image-loader@4.13.2/dist/cornerstoneWADOImageLoaderWebWorker.min.js',
    taskConfiguration: {
      decodeTask: {
        initializeCodecsOnIdle: true,
        codecsPath: 'https://cdn.jsdelivr.net/npm/cornerstone-wado-image-loader@4.13.2/dist/cornerstoneWADOImageLoaderCodecs.min.js',
      },
    },
  };

  cornerstoneWADOImageLoader.webWorkerManager.initialize(config);

  // 3. تهيئة نظام الأدوات
  cornerstoneTools.init({
    showSVGCursors: true,
    globalToolSyncEnabled: true,
  });

  isInitialized = true;
  console.log('✅ PACS Engine: Global Cornerstone Initialized Successfully');
}
