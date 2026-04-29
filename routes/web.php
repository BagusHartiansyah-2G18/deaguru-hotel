<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Capp;

// Route::get('/', function () {});
Route::get('/',  [Capp::class, "index"]);
Route::get('/buy',  [Capp::class, "buy"]);
Route::get('/rent',  [Capp::class, "rent"]);
Route::get('/region/{code}',  [Capp::class, "region"])->name("region");
Route::get('/detail/{code}',  [Capp::class, "detail"])->name("detail-property");

Route::get('/sell',  [Capp::class, "sell"]);
Route::get('/comming-soon',  [Capp::class, "commingSoon"]);

