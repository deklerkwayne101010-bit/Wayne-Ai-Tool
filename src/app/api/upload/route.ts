import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { supabaseAdmin } from '@/lib/supabase';

// File validation constants
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/svg+xml',
  'application/pdf'
];

const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.pdf'];

export async function POST(request: NextRequest) {
  try {
    // Get the current user session
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        {
          error: 'No authentication token provided. Please sign in to continue.',
          code: 'NO_AUTH_TOKEN'
        },
        { status: 401 }
      );
    }

    // Verify user authentication
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json(
        {
          error: 'Invalid authentication token format. Please sign in again.',
          code: 'INVALID_TOKEN_FORMAT'
        },
        { status: 401 }
      );
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError) {
      console.error('Auth error:', authError);
      return NextResponse.json(
        {
          error: 'Authentication failed. Your session may have expired. Please sign in again.',
          code: 'AUTH_FAILED',
          details: authError.message
        },
        { status: 401 }
      );
    }

    if (!user) {
      return NextResponse.json(
        {
          error: 'User not authenticated. Please sign in to continue.',
          code: 'USER_NOT_FOUND'
        },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only images and PDFs are allowed.' },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      );
    }

    // Generate unique filename with user ID prefix
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 15);
    const fileName = `${user.id}/${timestamp}_${randomId}.${fileExtension}`;

    // Upload file to Supabase storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('user-assets')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return NextResponse.json(
        { error: 'Failed to upload file' },
        { status: 500 }
      );
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('user-assets')
      .getPublicUrl(fileName);

    // Store file metadata in database (optional - for better organization)
    const fileMetadata = {
      id: uploadData.path,
      user_id: user.id,
      file_name: file.name,
      file_path: uploadData.path,
      file_url: publicUrl,
      file_type: file.type,
      file_size: file.size,
      uploaded_at: new Date().toISOString()
    };

    // Return success response
    return NextResponse.json({
      success: true,
      file: {
        id: uploadData.path,
        name: file.name,
        url: publicUrl,
        type: file.type,
        size: file.size,
        path: uploadData.path
      }
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint to retrieve user's uploaded assets
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        {
          error: 'No authentication token provided. Please sign in to continue.',
          code: 'NO_AUTH_TOKEN'
        },
        { status: 401 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json(
        {
          error: 'Invalid authentication token format. Please sign in again.',
          code: 'INVALID_TOKEN_FORMAT'
        },
        { status: 401 }
      );
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError) {
      console.error('Auth error:', authError);
      return NextResponse.json(
        {
          error: 'Authentication failed. Your session may have expired. Please sign in again.',
          code: 'AUTH_FAILED',
          details: authError.message
        },
        { status: 401 }
      );
    }

    if (!user) {
      return NextResponse.json(
        {
          error: 'User not authenticated. Please sign in to continue.',
          code: 'USER_NOT_FOUND'
        },
        { status: 401 }
      );
    }

    // List user's files from storage
    const { data: files, error: listError } = await supabase.storage
      .from('user-assets')
      .list(user.id, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (listError) {
      console.error('List error:', listError);
      return NextResponse.json(
        { error: 'Failed to retrieve files' },
        { status: 500 }
      );
    }

    // Transform files to include public URLs
    const assets = files?.map(file => {
      const { data: { publicUrl } } = supabase.storage
        .from('user-assets')
        .getPublicUrl(`${user.id}/${file.name}`);

      return {
        id: `${user.id}/${file.name}`,
        name: file.name,
        url: publicUrl,
        type: getFileTypeFromName(file.name),
        size: file.metadata?.size || 0,
        path: `${user.id}/${file.name}`,
        uploaded_at: file.created_at
      };
    }) || [];

    return NextResponse.json({
      success: true,
      assets
    });

  } catch (error) {
    console.error('Get assets error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE endpoint to remove uploaded assets
export async function DELETE(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        {
          error: 'No authentication token provided. Please sign in to continue.',
          code: 'NO_AUTH_TOKEN'
        },
        { status: 401 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json(
        {
          error: 'Invalid authentication token format. Please sign in again.',
          code: 'INVALID_TOKEN_FORMAT'
        },
        { status: 401 }
      );
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError) {
      console.error('Auth error:', authError);
      return NextResponse.json(
        {
          error: 'Authentication failed. Your session may have expired. Please sign in again.',
          code: 'AUTH_FAILED',
          details: authError.message
        },
        { status: 401 }
      );
    }

    if (!user) {
      return NextResponse.json(
        {
          error: 'User not authenticated. Please sign in to continue.',
          code: 'USER_NOT_FOUND'
        },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const filePath = searchParams.get('path');

    if (!filePath) {
      return NextResponse.json(
        { error: 'File path required' },
        { status: 400 }
      );
    }

    // Verify the file belongs to the user
    if (!filePath.startsWith(`${user.id}/`)) {
      return NextResponse.json(
        { error: 'Unauthorized to delete this file' },
        { status: 403 }
      );
    }

    // Delete file from storage
    const { error: deleteError } = await supabase.storage
      .from('user-assets')
      .remove([filePath]);

    if (deleteError) {
      console.error('Delete error:', deleteError);
      return NextResponse.json(
        { error: 'Failed to delete file' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'File deleted successfully'
    });

  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Helper function to determine file type from filename
function getFileTypeFromName(fileName: string): string {
  const extension = fileName.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'webp':
      return 'image';
    case 'svg':
      return 'svg';
    case 'pdf':
      return 'pdf';
    default:
      return 'unknown';
  }
}