import imageCompression from 'browser-image-compression';

export async function compressImage(file: File): Promise<File> {
    const options = {
        maxSizeMB: 0.2,         // 200KB
        maxWidthOrHeight: 1200,  // 最大解像度 1200px
        useWebWorker: true,
        fileType: 'image/webp' as const,
    };

    try {
        const compressedFile = await imageCompression(file, options);
        return compressedFile;
    } catch (error) {
        console.error('画像圧縮エラー:', error);
        return file; // エラー時は元画像を返す
    }
}

export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
