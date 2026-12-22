const API_BASE = import.meta.env.VITE_API_URL || '/api';
export async function submitInquiry(payload){
  const response = await fetch(`${API_BASE}/inquiries`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data = await response.json().catch(()=>({message:'Unexpected server response'}));
  if(!response.ok) throw new Error(data.message || 'Unable to process your enquiry');
  return data;
}
