// Servicio para manejar las llamadas
const CALLS_STORAGE_KEY = 'ass-promesa-calls-v1';

// Funciones de utilidad
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Generar audio base64 simulado (tonos de ejemplo)
const generateFakeAudio = (text, voiceOptions = {}) => {
  // En una implementación real, usaríamos SpeechSynthesis API
  // Aquí simulamos un audio base64 con tonos
  const fakeAudio = `data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==`;
  return fakeAudio;
};

// Generar transcripción simulada basada en el texto
const generateTranscript = (text) => {
  const responses = [
    'Buenos días, le llama ASS Promesa.',
    '¿Cómo están sus sistemas automatizados?',
    'Tenemos novedades importantes para ustedes.',
    '¿Podríamos programar una reunión esta semana?',
    'Muchas gracias por su tiempo.',
    'Quedamos atentos a cualquier duda.',
    'Excelente, seguiremos en contacto.',
    '¿Algo más en lo que pueda ayudarle?',
    'Perfecto, lo tendremos en cuenta.',
    'Gracias por la información.'
  ];
  
  let transcript = text + ' ';
  for (let i = 0; i < 3; i++) {
    transcript += responses[Math.floor(Math.random() * responses.length)] + ' ';
  }
  return transcript.trim();
};

// Generar keywords simuladas
const generateKeywords = (text) => {
  const allKeywords = [
    'automatización', 'sistemas', 'clínica', 'empresa', 'software', 
    'implementación', 'soporte', 'actualización', 'facturación', 'gestión',
    'procesos', 'eficiencia', 'digital', 'transformación', 'soluciones'
  ];
  
  const textKeywords = text.toLowerCase().split(/\W+/).filter(word => word.length > 3);
  const randomKeywords = allKeywords.sort(() => 0.5 - Math.random()).slice(0, 3);
  
  return [...new Set([...textKeywords, ...randomKeywords])].slice(0, 5);
};

// Generar sentimiento simulado
const generateSentiment = (text) => {
  const positiveWords = ['excelente', 'perfecto', 'gracias', 'bien', 'bueno', 'ok', 'buen'];
  const negativeWords = ['problema', 'error', 'falla', 'mal', 'malo', 'dificultad', 'problemas'];
  
  const lowerText = text.toLowerCase();
  const hasPositive = positiveWords.some(word => lowerText.includes(word));
  const hasNegative = negativeWords.some(word => lowerText.includes(word));
  
  if (hasPositive && !hasNegative) return 'positivo';
  if (hasNegative && !hasPositive) return 'negativo';
  return 'neutral';
};

// Servicio principal
export const callsService = {
  // Obtener todas las llamadas
  getCalls: () => {
    try {
      const calls = localStorage.getItem(CALLS_STORAGE_KEY);
      return calls ? JSON.parse(calls) : [];
    } catch (error) {
      console.error('Error getting calls:', error);
      return [];
    }
  },

  // Guardar llamadas
  saveCalls: (calls) => {
    try {
      localStorage.setItem(CALLS_STORAGE_KEY, JSON.stringify(calls));
    } catch (error) {
      console.error('Error saving calls:', error);
    }
  },

  // Crear una nueva llamada
  createCall: (callData) => {
    const newCall = {
      id: generateUUID(),
      client: callData.client,
      agent: callData.agent || 'Agente 1',
      timestamp: new Date().toISOString(),
      duration: callData.duration || Math.floor(Math.random() * 300) + 60, // 1-5 minutos
      result: callData.result || 'atendida',
      tags: callData.tags || [],
      audio_base64: callData.audio_base64 || generateFakeAudio(callData.text, callData.voiceOptions),
      transcript: callData.transcript || generateTranscript(callData.text),
      voice: callData.voice || 'Voz A',
      keywords: callData.keywords || generateKeywords(callData.text),
      sentiment: callData.sentiment || generateSentiment(callData.text),
      size: callData.size || Math.floor(Math.random() * 1000000) + 100000, // 100KB - 1MB
      type: callData.type || 'entrante',
      quality: callData.quality || 90 + Math.floor(Math.random() * 10),
      location: callData.location || ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata'][Math.floor(Math.random() * 5)],
      device: callData.device || ['Desktop', 'Mobile', 'Tablet'][Math.floor(Math.random() * 3)],
      network: callData.network || ['WiFi', '4G', '5G', 'Fiber'][Math.floor(Math.random() * 4)],
      battery: callData.battery || 80 + Math.floor(Math.random() * 20),
      signal: callData.signal || ['Excelente', 'Buena', 'Regular'][Math.floor(Math.random() * 3)],
      recording: callData.recording !== undefined ? callData.recording : true,
      pinned: callData.pinned || false,
      starred: callData.starred || false,
      priority: callData.priority || 'normal',
      category: callData.category || 'soporte',
      duration_formatted: `${Math.floor(callData.duration / 60)}m ${callData.duration % 60}s`,
      date: new Date().toISOString().split('T')[0],
      start_time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      end_time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      notes: callData.notes || '',
      rating: callData.rating || 0,
      feedback: callData.feedback || '',
      resolution_time: callData.duration,
      satisfaction: callData.satisfaction || 0,
      channel: callData.channel || 'teléfono',
      outcome: callData.outcome || 'pendiente',
      follow_up_needed: callData.follow_up_needed || false,
      created_by: callData.created_by || 'Usuario',
      updated_at: new Date().toISOString(),
      attachments: callData.attachments || [],
      shared_with: callData.shared_with || [],
      permissions: callData.permissions || 'read_write',
      status: callData.status || 'abierto',
      resolution: callData.resolution || '',
      next_action: callData.next_action || '',
      escalation_level: callData.escalation_level || 0,
      response_time: callData.response_time || 0,
      first_response_time: callData.first_response_time || 0,
      resolution_sla_met: callData.resolution_sla_met || false,
      customer_satisfaction: callData.customer_satisfaction || 0,
      internal_notes: callData.internal_notes || '',
      custom_fields: callData.custom_fields || {}
    };

    const calls = callsService.getCalls();
    calls.unshift(newCall);
    callsService.saveCalls(calls);
    return newCall;
  },

  // Eliminar una llamada
  deleteCall: (callId) => {
    const calls = callsService.getCalls();
    const updatedCalls = calls.filter(call => call.id !== callId);
    callsService.saveCalls(updatedCalls);
    return updatedCalls;
  },

  // Actualizar una llamada
  updateCall: (callId, updates) => {
    const calls = callsService.getCalls();
    const updatedCalls = calls.map(call => 
      call.id === callId ? { ...call, ...updates, updated_at: new Date().toISOString() } : call
    );
    callsService.saveCalls(updatedCalls);
    return updatedCalls.find(call => call.id === callId);
  },

  // Archivar una llamada
  archiveCall: (callId) => {
    const calls = callsService.getCalls();
    const updatedCalls = calls.filter(call => call.id !== callId);
    callsService.saveCalls(updatedCalls);
    return updatedCalls;
  },

  // Marcar como leído
  markAsRead: (callId) => {
    const calls = callsService.getCalls();
    const updatedCalls = calls.map(call => 
      call.id === callId ? { ...call, read: true } : call
    );
    callsService.saveCalls(updatedCalls);
    return updatedCalls.find(call => call.id === callId);
  },

  // Buscar llamadas
  searchCalls: (query) => {
    const calls = callsService.getCalls();
    return calls.filter(call => 
      call.client.toLowerCase().includes(query.toLowerCase()) ||
      call.transcript.toLowerCase().includes(query.toLowerCase()) ||
      call.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
  },

  // Filtrar llamadas
  filterCalls: (filters) => {
    const calls = callsService.getCalls();
    return calls.filter(call => {
      let match = true;
      
      if (filters.client) {
        match = match && call.client.toLowerCase().includes(filters.client.toLowerCase());
      }
      
      if (filters.result) {
        match = match && call.result === filters.result;
      }
      
      if (filters.agent) {
        match = match && call.agent === filters.agent;
      }
      
      if (filters.tag) {
        match = match && call.tags.includes(filters.tag);
      }
      
      if (filters.startDate) {
        match = match && new Date(call.timestamp) >= new Date(filters.startDate);
      }
      
      if (filters.endDate) {
        match = match && new Date(call.timestamp) <= new Date(filters.endDate);
      }
      
      if (filters.type) {
        match = match && call.type === filters.type;
      }
      
      if (filters.priority) {
        match = match && call.priority === filters.priority;
      }
      
      return match;
    });
  },

  // Ordenar llamadas
  sortCalls: (calls, sortBy = 'timestamp', order = 'desc') => {
    return [...calls].sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'timestamp' || sortBy === 'date') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (order === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  },

  // Exportar llamadas a CSV
  exportCallsCSV: (calls) => {
    const csvContent = [
      ['ID', 'Cliente', 'Agente', 'Fecha', 'Duración', 'Resultado', 'Voz', 'Sentimiento', 'Categoría', 'Prioridad'].join(','),
      ...calls.map(call => [
        call.id,
        `"${call.client}"`,
        `"${call.agent}"`,
        call.timestamp,
        call.duration,
        call.result,
        call.voice,
        call.sentiment,
        call.category,
        call.priority
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `llamadas_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  // Exportar audio
  exportAudio: (callId) => {
    const calls = callsService.getCalls();
    const call = calls.find(c => c.id === callId);
    if (!call || !call.audio_base64) return;

    const link = document.createElement('a');
    link.href = call.audio_base64;
    link.download = `${call.client}_llamada_${call.timestamp.replace(/[:]/g, '-')}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  // Exportar todas las llamadas como ZIP (simulado)
  exportAllCalls: (calls) => {
    // En una implementación real, se crearía un archivo ZIP
    // Aquí simulamos la funcionalidad
    const zipData = {
      calls: calls,
      exportDate: new Date().toISOString(),
      total: calls.length
    };
    
    const blob = new Blob([JSON.stringify(zipData, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `llamadas_completas_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  // Simular webhook para conectar con backend real
  pushToWebhook: async (url, payload) => {
    try {
      // Este es un hookpoint para conectar con backend real
      console.log('Webhook payload:', payload);
      // await fetch(url, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // });
      return { success: true, message: 'Payload enviado al webhook', data: payload };
    } catch (error) {
      console.error('Error en webhook:', error);
      return { success: false, error: error.message };
    }
  },

  // Obtener estadísticas
  getAnalytics: () => {
    const calls = callsService.getCalls();
    return {
      totalCalls: calls.length,
      totalDuration: calls.reduce((sum, call) => sum + call.duration, 0),
      averageDuration: calls.length > 0 ? Math.round(calls.reduce((sum, call) => sum + call.duration, 0) / calls.length) : 0,
      answeredCalls: calls.filter(call => call.result === 'atendida').length,
      unansweredCalls: calls.filter(call => call.result === 'no contestó').length,
      messageCalls: calls.filter(call => call.result === 'mensaje').length,
      successRate: calls.length > 0 ? Math.round((calls.filter(call => call.result === 'atendida').length / calls.length) * 100) : 0,
      agents: [...new Set(calls.map(call => call.agent))],
      categories: [...new Set(calls.map(call => call.category))],
      priorities: [...new Set(calls.map(call => call.priority))],
      clients: [...new Set(calls.map(call => call.client))],
      monthlyStats: calls.reduce((acc, call) => {
        const month = call.date.substring(0, 7); // YYYY-MM
        if (!acc[month]) {
          acc[month] = { calls: 0, duration: 0, answered: 0 };
        }
        acc[month].calls++;
        acc[month].duration += call.duration;
        if (call.result === 'atendida') acc[month].answered++;
        return acc;
      }, {})
    };
  }
};

export default callsService;