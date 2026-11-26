<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    /**
     * Register Member Baru & Generate She EO Club ID
     */
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'phone' => 'nullable|string|max:30',
            'role' => 'nullable|in:customer,admin,superadmin',
            'tier' => 'nullable|in:Associate,Executive,Board of Director', // <-- Tambahkan validasi tier
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        $uniqueMemberId = 'SHE-EO-' . strtoupper(substr(uniqid(), -4));

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'member_id' => $uniqueMemberId,
            'tier' => $request->tier ?? 'Associate', // <-- Mengambil tier dari Postman, default ke Associate jika kosong
            'annual_spend' => 0.00,
            'phone' => $request->phone,
            'role' => $request->role ?? 'customer', // <-- Mengambil role dari Postman
        ]);

        $token = $user->createToken('SheEoAuthToken')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Registrasi berhasil! Selamat datang di She EO Club.',
            'data' => [
                'user' => $user,
                'token' => $token,
                'token_type' => 'Bearer'
            ]
        ], 201);
    }

    /**
     * Login Member Existing
     */
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Format email atau password tidak valid',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email atau password salah.'
            ], 401);
        }

        $user->tokens()->delete();
        $token = $user->createToken('SheEoAuthToken')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login berhasil!',
            'data' => [
                'user' => $user,
                'token' => $token,
                'token_type' => 'Bearer'
            ]
        ], 200);
    }

    /**
     * Ambil Data Profil User yang Sedang Login
     */
    public function me(Request $request)
    {
        return response()->json([
            'success' => true,
            'message' => 'Data profil berhasil diambil',
            'data' => $request->user()
        ], 200);
    }

    /**
     * Upgrade Tier Member Eksisting
     */
    public function upgradeTier(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'tier' => 'required|in:Associate,Executive,Board of Director',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi tier gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = $request->user();
        $user->tier = $request->tier;
        
        // Opsional: Anda bisa menyesuaikan annual_spend otomatis jika diperlukan
        if ($request->tier === 'Executive') {
            $user->annual_spend = max($user->annual_spend, 2500000);
        } elseif ($request->tier === 'Board of Director') {
            $user->annual_spend = max($user->annual_spend, 7500000);
        }

        $user->save();

        return response()->json([
            'success' => true,
            'message' => "Berhasil meningkatkan keanggotaan ke tier {$user->tier}!",
            'data' => [
                'user' => $user
            ]
        ], 200);
    }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Berhasil keluar (Logout).'
        ], 200);
    }
}
