import { NextRequest, NextResponse } from 'next/server';

// Mock saved jobs (in-memory for demo)
const savedJobsStore: Record<string, any[]> = {
  'user-1': [],
};

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId') || 'user-1';

    const savedJobs = savedJobsStore[userId] || [];

    return NextResponse.json({
      savedJobs,
      total: savedJobs.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch saved jobs' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, jobId, job } = await request.json();
    const userKey = userId || 'user-1';

    if (!savedJobsStore[userKey]) {
      savedJobsStore[userKey] = [];
    }

    // Check if already saved
    const exists = savedJobsStore[userKey].find((j) => j._id === jobId);
    if (!exists) {
      savedJobsStore[userKey].push({ _id: jobId, ...job, savedAt: new Date() });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to save job' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId, jobId } = await request.json();
    const userKey = userId || 'user-1';

    if (savedJobsStore[userKey]) {
      savedJobsStore[userKey] = savedJobsStore[userKey].filter(
        (j) => j._id !== jobId
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete saved job' },
      { status: 500 }
    );
  }
}
