// Vercel Serverless Function - POST vào createToken API
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST' || req.method === 'GET') {
    try {
      // Cấu hình mặc định (fallback)
      const DEFAULT_CONFIG = {
        isdn: '84866793764',
        token: '3c4ac9ef-7566-4601-bfa7-b08649849c60-d2ViXzg0ODY2NzkzNzY0',
        lang: 'vi',
        pay_code: 'topup_web'
      };
      
      // Lấy parameters từ query string hoặc body
      const { isdn, token, lang, pay_code } = req.method === 'GET' ? req.query : req.body;
      
      // Sử dụng config từ request hoặc fallback về default
      const config = {
        isdn: isdn || DEFAULT_CONFIG.isdn,
        token: token || DEFAULT_CONFIG.token,
        lang: lang || DEFAULT_CONFIG.lang,
        pay_code: pay_code || DEFAULT_CONFIG.pay_code
      };
      
      console.log('Using config:', {
        isdn: config.isdn,
        token: config.token.substring(0, 20) + '...',
        lang: config.lang,
        pay_code: config.pay_code
      });
      
      // POST vào API createToken (KHÔNG CẦN amount parameter)
      const apiUrl = `https://apigami.viettel.vn/mvt-api/myviettel.php/momo/createToken?lang=${config.lang}&pay_code=${config.pay_code}&token=${config.token}&isdn=${config.isdn}`;
      
      console.log('Calling createToken API:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      console.log('API Response:', data);
      
      return res.status(200).json(data);
      
    } catch (error) {
      console.error('Error:', error);
      return res.status(500).json({ 
        errorCode: 1, 
        message: 'Lỗi khi gọi API: ' + error.message 
      });
    }
  }

  return res.status(405).json({ 
    errorCode: 1,
    message: 'Method not allowed' 
  });
}
