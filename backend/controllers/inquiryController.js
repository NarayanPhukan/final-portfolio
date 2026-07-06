const supabase = require('../config/supabase');

const getInquiries = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching inquiries:", error);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json(data);
  } catch (err) {
    console.error("Server error fetching inquiries:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

const createInquiry = async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert([{ name, email, message }])
      .select();

    if (error) {
      console.error("Error creating inquiry:", error);
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (err) {
    console.error("Server error creating inquiry:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

const updateInquiryStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const { data, error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) {
      console.error("Error updating inquiry:", error);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json(data[0]);
  } catch (err) {
    console.error("Server error updating inquiry:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

module.exports = {
  getInquiries,
  createInquiry,
  updateInquiryStatus
};
