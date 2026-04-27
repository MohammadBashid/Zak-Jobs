import { NextRequest, NextResponse } from 'next/server';

interface AnalyzeRequest {
  resumeText: string;
  jobRequirements: string[];
  jobId?: string;
  jobTitle?: string;
  company?: string;
}

export async function POST(request: NextRequest) {
  try {
    const { resumeText, jobRequirements, jobId, jobTitle, company }: AnalyzeRequest = await request.json();

    if (!resumeText || !jobRequirements || jobRequirements.length === 0) {
      return NextResponse.json(
        { error: 'Resume text and job requirements are required' },
        { status: 400 }
      );
    }

    const resumeLower = resumeText.toLowerCase();
    const matchedSkills: string[] = [];
    const missingSkills: string[] = [];
    const suggestedKeywords: string[] = [];
    const keywords = ['experienced', 'proficient', 'expert', 'certified', 'developed', 'led', 'collaborated', 'design', 'launched'];

    jobRequirements.forEach((req) => {
      const reqLower = req.toLowerCase();
      if (resumeLower.includes(reqLower)) {
        matchedSkills.push(req);
      } else {
        missingSkills.push(req);
      }
    });

    keywords.forEach((keyword) => {
      if (!resumeLower.includes(keyword)) {
        suggestedKeywords.push(keyword);
      }
    });

    const score = Math.round((matchedSkills.length / jobRequirements.length) * 100);
    const matchRate = Math.round((matchedSkills.length / jobRequirements.length) * 100);
    const estimatedReadTime = `${Math.max(1, Math.ceil(resumeText.split(/\s+/).length / 200))} min read`;

    let feedback = '';
    let summary = '';

    if (score >= 80) {
      feedback = 'Excellent match! Your resume is well aligned with the job requirements.';
      summary = 'Strong compatibility detected. Keep the same structure and keyword usage for best results.';
    } else if (score >= 60) {
      feedback = `Good match! You matched ${matchedSkills.length} of ${jobRequirements.length} required skills.`;
      summary = 'Nice progress. Add a few more relevant keywords and examples to improve your score.';
    } else if (score >= 40) {
      feedback = `Moderate match. Focus on these missing requirements to improve your fit.`;
      summary = 'Your resume has some alignment, but needs more role-specific examples and keywords.';
    } else {
      feedback = 'Limited match. Add more targeted experiences and keywords for this role.';
      summary = 'The resume should emphasize technical skills, tools, and project outcomes relevant to the position.';
    }

    return NextResponse.json({
      jobId,
      jobTitle,
      company,
      score,
      matchedSkills,
      missingSkills,
      feedback,
      matchRate,
      suggestedKeywords: suggestedKeywords.slice(0, 4),
      summary,
      estimatedReadTime,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to analyze resume' },
      { status: 500 }
    );
  }
}
