const supabase = require('../config/supabase');

const getProjects = async (req, res) => {
  const { data, error } = await supabase.from('projects').select('*');
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json(data);
};

const createProject = async (req, res) => {
  const { title, category, status, url, image_url, description, badge_text, badge_color, link_text, tags } = req.body;
  const { data, error } = await supabase.from('projects').insert([{ 
    title, category, status, url, image_url, description, badge_text, badge_color, link_text, tags 
  }]).select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
};

const deleteProject = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json({ message: 'Project deleted successfully' });
};

module.exports = { getProjects, createProject, deleteProject };
