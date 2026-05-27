const browserSync = require('browser-sync').create();
const chokidar = require('chokidar');
const fs = require('fs-extra');
const path = require('path');

const destPath = './dist';

console.log('🚀 Starting development server...\n');

function startWatchers() {
    // HTMLファイルの監視とコピー
    chokidar.watch('./src/**/*.html', {
        ignoreInitial: true
    }).on('all', async (event, filePath) => {
        if (event === 'add' || event === 'change') {
            const relativePath = path.relative('./src', filePath);
            const destFile = path.join(destPath, relativePath);
            await fs.copy(filePath, destFile);
            console.log(`✓ HTML: ${relativePath}`);
            browserSync.reload();
        } else if (event === 'unlink') {
            const relativePath = path.relative('./src', filePath);
            const destFile = path.join(destPath, relativePath);
            await fs.remove(destFile);
            console.log(`✗ Deleted: ${relativePath}`);
            browserSync.reload();
        }
    });

    // CSSファイルの監視（Live Sass Compilerの出力を監視）
    chokidar.watch(`${destPath}/css/**/*.css`, {
        ignoreInitial: true
    }).on('change', (filePath) => {
        console.log(`✓ CSS: ${path.basename(filePath)}`);
        browserSync.reload('*.css');
    });

    // JSファイルの監視とコピー
    chokidar.watch('./src/js/**/*.js', {
        ignoreInitial: true
    }).on('all', async (event, filePath) => {
        if (event === 'add' || event === 'change') {
            const relativePath = path.relative('./src/js', filePath);
            const destFile = path.join(`${destPath}/js`, relativePath);
            await fs.copy(filePath, destFile);
            console.log(`✓ JS: ${relativePath}`);
            browserSync.reload();
        } else if (event === 'unlink') {
            const relativePath = path.relative('./src/js', filePath);
            const destFile = path.join(`${destPath}/js`, relativePath);
            await fs.remove(destFile);
            console.log(`✗ Deleted JS: ${relativePath}`);
            browserSync.reload();
        }
    });

    // 画像ファイルの監視とコピー
    chokidar.watch('./src/img/**/*', {
        ignoreInitial: true
    }).on('all', async (event, filePath) => {
        if (event === 'add' || event === 'change') {
            const relativePath = path.relative('./src/img', filePath);
            const destFile = path.join(`${destPath}/img`, relativePath);
            await fs.copy(filePath, destFile);
            console.log(`✓ IMG: ${relativePath}`);
            browserSync.reload();
        } else if (event === 'unlink') {
            const relativePath = path.relative('./src/img', filePath);
            const destFile = path.join(`${destPath}/img`, relativePath);
            await fs.remove(destFile);
            console.log(`✗ Deleted IMG: ${relativePath}`);
            browserSync.reload();
        }
    });

    // copyフォルダの監視
    chokidar.watch('./src/copy/**/*', {
        ignoreInitial: true
    }).on('all', async (event, filePath) => {
        if (event === 'add' || event === 'change') {
            const relativePath = path.relative('./src/copy', filePath);
            const destFile = path.join(destPath, relativePath);
            await fs.copy(filePath, destFile);
            console.log(`✓ Copy: ${relativePath}`);
            browserSync.reload();
        } else if (event === 'unlink') {
            const relativePath = path.relative('./src/copy', filePath);
            const destFile = path.join(destPath, relativePath);
            await fs.remove(destFile);
            console.log(`✗ Deleted: ${relativePath}`);
            browserSync.reload();
        }
    });

    console.log('\n👀 Watching files for changes...');
    console.log('📝 HTML: src/**/*.html');
    console.log('🎨 SCSS: Use Live Sass Compiler in VSCode');
    console.log('📜 JS:   src/js/**/*.js');
    console.log('🖼️  IMG:  src/img/**/*');
    console.log('📁 Copy: src/copy/**/*');
    console.log('\n💡 Press Ctrl+C to stop\n');
}

// Browser Sync起動完了後にウォッチャーを登録
browserSync.init({
    server: {
        baseDir: destPath
    },
    port: 3000,
    open: false,
    notify: false,
    reloadDelay: 0,
    reloadDebounce: 0,
    injectChanges: true,
    ui: false,
}, function() {
    console.log('✨ Browser Sync started at: http://localhost:3000');
    startWatchers();
});
