const {
    src,
    dest,
    watch,
    series,
    parallel,
    lastRun
} = require("gulp");
const changed = require('gulp-changed');
const del = require("del");


const sass = require("gulp-sass")(require("sass"));
const plumber = require("gulp-plumber");
const notify = require("gulp-notify");
const postcss = require("gulp-postcss");
const sassGlob = require('gulp-sass-glob-use-forward');
const mqpacker = require("css-mqpacker");
const sortCSSmq = require('sort-css-media-queries');
const autoprefixer = require("autoprefixer");
const cssdeclsort = require("css-declaration-sorter");
const postcssCalc = require("postcss-calc");

const imagemin = require("gulp-imagemin");
const imageminPngquant = require("imagemin-pngquant");
const imageminMozjpeg = require("imagemin-mozjpeg");
const imageminSvgo = require("imagemin-svgo");

const browserSync = require("browser-sync");
const webp = require("gulp-webp");

const mode = require("gulp-mode")({
    modes: ["production", "development"],
    default: "development",
    verbose: false
});
const isDevelopment = mode.development();


// HTML===========================================
const htmlCopy = (done) => {
    return src('./src/**/*.html')
        .pipe(dest('./dist'));
}


// SCSS===========================================
const compileSass = (done) => {
    const postcssPlugins = [
        autoprefixer({
            cascade: false
        }),
        cssdeclsort({
            order: "alphabetical"
        }),
        mqpacker({
            sort: sortCSSmq
        }),
        // postcssCalc()
    ];
    return src("./src/scss/**/*.scss", {
            sourcemaps: (isDevelopment ? true : false)
        })
        .pipe(plumber({
            errorHandler: notify.onError("Error: <%= error.message %>")
        }))
        .pipe(sassGlob())
        .pipe(sass.sync({
            outputStyle: "expanded",
            includePaths: ['src/scss']
        }))
        .pipe(postcss(postcssPlugins))
        .pipe(dest("./dist/css", {
            sourcemaps: (isDevelopment ? "./sourcemaps" : false)
        }))
        .pipe(notify({
            message: 'Sassがコンパイルされました！',
            onLast: true
        }));
};

// JavaScript===========================================
const jsCopy = (done) => {
    return src('./src/js/**/*.js')
        .pipe(dest('./dist/js'));
}

// image===========================================
const imageminOption = [
    imageminPngquant({
        quality: [0.65, 0.8]
    }),
    imageminMozjpeg({
        quality: 80
    }),
    imageminSvgo({
        plugins: [
        {
            name: 'preset-default',
            params: {
                overrides: {
                    removeViewBox: false,
                    removeMetadata: false
                }
            }
        },
        {
            name: 'removeAttrs',
            params: {
                attrs: '(color)'
            }
        }]
    }),
    imagemin.gifsicle({
        interlaced: false,
        optimizationLevel: 1,
        colors: 256
    }),
];
const imageminFunc = () => {
    return src('./src/img/**/*.{png,jpg,jpeg,svg}')
        .pipe(plumber({
            errorHandler: notify.onError("Error: <%= error.message %>")
        }))
        .pipe(changed('./dist/img'))
        .pipe(imagemin(imageminOption))
        .pipe(dest('./dist/img'));
}


// webp===========================================
const generateWebp = (done) => {
    src("./src/img/**/*.{png,jpg,jpeg}")
        .pipe(changed('./dist/img'))
        .pipe(webp())
        .pipe(dest("dist/img"));
    done();
};

// copy===========================================
const copy = (done) => {
    return src('./src/copy/**/*')
        .pipe(dest('./dist'));
}


// clean===========================================
const distClean = () => {
    return del('./dist', {
        force: true
    });
}


const buildServer = (done) => {
    browserSync.init({
        port: 3000,
        files: ["**/*"],
        // 静的サイト
        server: {
            baseDir: "./dist"
        },
        // 動的サイト
        // proxy: "http://localsite.local/",
        open: true,
        watchOptions: {
            debounceDelay: 1000,
        },
    });
    done();
};

const browserReload = (done) => {
    browserSync.reload();
    done();
};



const watchFiles = () => {
    watch("./src/**/*.html", series(htmlCopy, browserReload))
    watch("./src/scss/**/*.scss", series(compileSass, browserReload));
    watch("./src/js/**/*.js", series(jsCopy, browserReload));
    watch("./src/img/**/*", series(parallel(imageminFunc, generateWebp), browserReload));
    watch("./src/copy/**/*.html", series(copy, browserReload))
};


module.exports = {
    html: htmlCopy,
    sass: compileSass,
    js: jsCopy,
    copy: copy,
    imagemin: imageminFunc,
    webp: generateWebp,
    image: parallel(imageminFunc, generateWebp),
    distclean: distClean,
    build: series(distClean, parallel(htmlCopy, compileSass, jsCopy, copy, imageminFunc, generateWebp)),
    default: series(
        distClean,
        parallel(htmlCopy, compileSass, jsCopy, copy, imageminFunc, generateWebp),
        series(buildServer, watchFiles)
    ),
};