<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        return response()->json([
            'success' => true,
            'message' => 'Wishlist berhasil diambil',
            'data' => []
        ], 200);
    }

    public function toggle(Request $request)
    {
        return response()->json([
            'success' => true,
            'message' => 'Wishlist berhasil diperbarui',
        ], 200);
    }
}