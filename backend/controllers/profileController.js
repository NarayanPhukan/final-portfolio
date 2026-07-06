const supabase = require('../config/supabase');

const getProfile = async (req, res) => {
  const { data, error } = await supabase.from('profile').select('*').limit(1).single();
  
  if (error && error.code !== 'PGRST116') { // PGRST116 means no rows found, which is fine initially
    return res.status(400).json({ error: error.message });
  }
  
  res.status(200).json(data || {});
};

const updateProfile = async (req, res) => {
  const { display_name, avatar_url, academic_status, bio, github_url, linkedin_url, twitter_url } = req.body;
  
  // First, try to see if a profile exists
  const { data: existingProfile } = await supabase.from('profile').select('id').limit(1).single();
  
  let result;
  if (existingProfile) {
    // Update existing
    result = await supabase.from('profile').update({
      display_name, avatar_url, academic_status, bio, github_url, linkedin_url, twitter_url, updated_at: new Date()
    }).eq('id', existingProfile.id).select();
  } else {
    // Insert new
    result = await supabase.from('profile').insert([{
      display_name, avatar_url, academic_status, bio, github_url, linkedin_url, twitter_url
    }]).select();
  }
  
  if (result.error) return res.status(400).json({ error: result.error.message });
  res.status(200).json(result.data[0]);
};

module.exports = { getProfile, updateProfile };
