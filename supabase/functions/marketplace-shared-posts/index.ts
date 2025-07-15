import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS'
}

interface ShareRequest {
  analysisId: string;
  title?: string;
  description?: string;
  makePublic: boolean;
}

interface GetSharedRequest {
  shareToken: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!
    const supabase = createClient(supabaseUrl, supabaseAnonKey)

    const url = new URL(req.url)
    const path = url.pathname

    if (req.method === 'POST' && path === '/marketplace-shared-posts') {
      // Handle sharing analysis
      const authHeader = req.headers.get('Authorization')
      if (!authHeader) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Get user from auth token
      const { data: { user }, error: authError } = await supabase.auth.getUser(
        authHeader.replace('Bearer ', '')
      )

      if (authError || !user) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { analysisId, title, description, makePublic }: ShareRequest = await req.json()

      // Verify the analysis belongs to the user
      const { data: analysis, error: analysisError } = await supabase
        .from('marketplace_analysis_history')
        .select('*')
        .eq('id', analysisId)
        .eq('user_id', user.id)
        .single()

      if (analysisError || !analysis) {
        return new Response(
          JSON.stringify({ error: 'Analysis not found or unauthorized' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Update the analysis with sharing information
      const updateData: any = {
        is_public: makePublic,
        shared_at: makePublic ? new Date().toISOString() : null
      }

      // Add custom title and description if provided
      if (title) updateData.share_title = title
      if (description) updateData.share_description = description

      const { data: updatedAnalysis, error: updateError } = await supabase
        .from('marketplace_analysis_history')
        .update(updateData)
        .eq('id', analysisId)
        .eq('user_id', user.id)
        .select('share_token, is_public, shared_at, share_title, share_description')
        .single()

      if (updateError) {
        console.error('Error updating analysis:', updateError)
        return new Response(
          JSON.stringify({ error: 'Failed to share analysis' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Generate shareable URL
      const baseUrl = req.headers.get('origin') || 'https://mai.cz'
      const shareUrl = `${baseUrl}/marketplace/shared/${updatedAnalysis.share_token}`

      return new Response(
        JSON.stringify({
          success: true,
          shareToken: updatedAnalysis.share_token,
          shareUrl: shareUrl,
          isPublic: updatedAnalysis.is_public,
          sharedAt: updatedAnalysis.shared_at,
          title: updatedAnalysis.share_title,
          description: updatedAnalysis.share_description
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (req.method === 'GET' && (path === '/marketplace-shared-posts' || path.startsWith('/marketplace-shared-posts/'))) {
      // Handle getting shared analysis by token  
      const url = new URL(req.url)
      const shareToken = url.searchParams.get('shareToken')

      if (!shareToken) {
        return new Response(
          JSON.stringify({ error: 'Share token required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Get the shared analysis (using public policy)
      const { data: analysis, error: analysisError } = await supabase
        .from('marketplace_analysis_history')
        .select(`
          id,
          share_token,
          is_public,
          shared_at,
          share_title,
          share_description,
          product_name,
          product_analysis,
          generated_ads,
          agent_config,
          generated_platforms,
          estimated_results,
          recommendations,
          uploaded_images,
          analysis_type,
          created_at,
          user_id
        `)
        .eq('share_token', shareToken)
        .eq('is_public', true)
        .single()

      if (analysisError || !analysis) {
        return new Response(
          JSON.stringify({ error: 'Shared analysis not found or not public' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Get user info for attribution (only public info)
      let authorInfo = null
      if (analysis.user_id) {
        const { data: userProfile } = await supabase
          .from('community_profiles')
          .select('name, company, avatar_url')
          .eq('user_id', analysis.user_id)
          .single()

        if (userProfile) {
          authorInfo = {
            name: userProfile.name || 'Anonymní uživatel',
            company: userProfile.company,
            avatar: userProfile.avatar_url
          }
        }
      }

      return new Response(
        JSON.stringify({
          success: true,
          analysis: {
            ...analysis,
            authorInfo
          }
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (req.method === 'GET' && path === '/marketplace-shared-posts/public') {
      // Handle getting all public shared analyses (for admin or public browse)
      const limit = parseInt(url.searchParams.get('limit') || '20')
      const offset = parseInt(url.searchParams.get('offset') || '0')

      const { data: analyses, error: analysesError } = await supabase
        .from('marketplace_analysis_history')
        .select(`
          id,
          share_token,
          is_public,
          shared_at,
          share_title,
          share_description,
          product_name,
          product_analysis,
          generated_platforms,
          uploaded_images,
          analysis_type,
          created_at,
          user_id
        `)
        .eq('is_public', true)
        .order('shared_at', { ascending: false })
        .range(offset, offset + limit - 1)

      if (analysesError) {
        console.error('Error fetching public analyses:', analysesError)
        return new Response(
          JSON.stringify({ error: 'Failed to fetch public analyses' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({
          success: true,
          analyses: analyses || []
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Handle unsharing (POST to /unshare)
    if (req.method === 'POST' && path === '/marketplace-shared-posts/unshare') {
      const authHeader = req.headers.get('Authorization')
      if (!authHeader) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data: { user }, error: authError } = await supabase.auth.getUser(
        authHeader.replace('Bearer ', '')
      )

      if (authError || !user) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { analysisId }: { analysisId: string } = await req.json()

      const { error: updateError } = await supabase
        .from('marketplace_analysis_history')
        .update({
          is_public: false,
          shared_at: null,
          share_title: null,
          share_description: null
        })
        .eq('id', analysisId)
        .eq('user_id', user.id)

      if (updateError) {
        console.error('Error unsharing analysis:', updateError)
        return new Response(
          JSON.stringify({ error: 'Failed to unshare analysis' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ success: true }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Not found' }),
      { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Function error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}) 