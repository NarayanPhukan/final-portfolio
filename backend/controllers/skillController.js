const supabase = require('../config/supabase');

const getSkills = async (req, res) => {
  const { data, error } = await supabase.from('skills').select('*').order('created_at', { ascending: true });
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json(data);
};

const createSkill = async (req, res) => {
  const { name, level, is_visible, icon, color, proficiency, description } = req.body;
  const { data, error } = await supabase.from('skills').insert([{ 
    name, level, is_visible, icon, color, proficiency, description 
  }]).select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
};

const deleteSkill = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('skills').delete().eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json({ message: 'Skill deleted successfully' });
};

const updateSkill = async (req, res) => {
  const { id } = req.params;
  const { is_visible } = req.body;
  const { data, error } = await supabase.from('skills').update({ is_visible }).eq('id', id).select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json(data[0]);
};

module.exports = { getSkills, createSkill, deleteSkill, updateSkill };
