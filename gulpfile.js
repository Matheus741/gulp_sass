const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');

const  paths = {
    sass: './src/sass/**/*.scss',
    js: './src/js/**/*.js',
    images: './images/**/*'
};

function compilaSass() {
    return gulp.src(paths.sass)
    .pipe(sass({outputStyle: 'compressed'}).on('error', sass.logError))
    .pipe(gulp.dest('./dist/css'));
}

function optimizeImages() {
    return gulp.src(paths.images)
    .pipe(imagemin())
    .pipe(gulp.dest('./dist/images'));
}


function minifyJS() {
    return gulp.src(paths.js)
        .pipe(uglify())
        .pipe(gulp.dest('./dist/js'));
}

function watchFiles() {
    gulp.watch(paths.sass, compilaSass);
    gulp.watch(paths.js, minifyJS);
    gulp.watch(paths.images, optimizeImages);
}



exports.sass = compilaSass;
exports.images = optimizeImages;
exports.js = minifyJS;
exports.default = gulp.series(compilaSass, optimizeImages, minifyJS);
exports.watch = watchFiles







