const supabase = require('../config/supabase');

const getHighlights = async (req, res) => {
  const { data, error } = await supabase.from('highlights').select('*').order('created_at', { ascending: true });
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json(data);
};

const createHighlight = async (req, res) => {
  const { title, subtitle, icon, color } = req.body;
  const { data, error } = await supabase.from('highlights').insert([{ 
    title, subtitle, icon, color 
  }]).select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
};

const deleteHighlight = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('highlights').delete().eq('id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json({ message: 'Highlight deleted successfully' });
};

module.exports = { getHighlights, createHighlight, deleteHighlight };
