export const allowedOrigins = [
  'https://passy.ai',
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://localhost:3003',
  'http://localhost:3004',
  'http://localhost:3005',
  'capacitor://localhost',
  'http://localhost'
];

export const corsHeaders = {
  'Access-Control-Allow-Origin': 'https://passy.ai',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

export const getCorsHeaders = (req: Request) => {
  const origin = req.headers.get('Origin');
  
  // Reflection is most robust for cross-origin local dev
  const isAllowed = origin && (
    allowedOrigins.includes(origin) || 
    origin.startsWith('http://localhost') ||
    origin.startsWith('http://127.0.0.1')
  );

  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE',
  };
};
