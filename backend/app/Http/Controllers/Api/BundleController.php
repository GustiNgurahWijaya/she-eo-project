<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class BundleController extends Controller
{
    public function calculateCustomBundle(Request $request)
    {
        return response()->json([
            'success' => true,
            'message' => 'Kalkulasi bundle berhasil',
            'data' => []
        ], 200);
    }
}