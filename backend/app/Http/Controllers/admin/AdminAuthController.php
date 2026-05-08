<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AdminAuthController extends Controller
{
    public function authenticate(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password'  => 'required|min:5'
        ]);


        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Please fix the validation errors',
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 400);
        }
        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            $userId = auth('sanctum')->user()->id;
            $user = User::find($userId);

            if ($user->role != 'admin') {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid credentials',
                    'data' => []
                ]);
            }

            $token = $user->createToken('token')->plainTextToken;
            return response()->json([
                'status' => true,
                'message' => 'You have logged in successfully',
                'data' => [
                    'name' => $user->name,
                    'token' => $token
                ]
            ], 200);
        } else {
            return response()->json([
                'status' => false,
                'message' => 'Invalid credentials',
                'data' => []
            ], 400);
        }
    }
}
