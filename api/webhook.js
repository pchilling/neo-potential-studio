// api/webhook.js  (Vercel Serverless Function)
import { Client } from '@line/bot-sdk';

const config = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.LINE_CHANNEL_SECRET,
};
const client = new Client(config);

export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({ status: 'OK', service: 'Steven Portfolio LINE Bot', timestamp: new Date().toISOString() });
  }
  if (req.method !== 'POST') return res.status(405).end();
  const events = req.body.events || [];
  await Promise.all(events.map(handleEvent));
  res.status(200).end();
}

async function handleEvent(event) {
  // 新加入好友 → 自動送名片
  if (event.type === 'follow') {
    return client.replyMessage(event.replyToken, flexCard(process.env.LIFF_URL, process.env.LINE_ADD_URL));
  }
  // 使用者輸入「名片」
  if (event.type === 'message' && event.message.type === 'text') {
    const text = (event.message.text || '').trim();
    if (/名片|card|profile/i.test(text)) {
      return client.replyMessage(event.replyToken, flexCard(process.env.LIFF_URL, process.env.LINE_ADD_URL));
    }
  }
  return Promise.resolve(null);
}

function flexCard(LIFF_URL, LINE_ADD_URL) {
  return {
    type: 'flex',
    altText: '數位名片',
    contents: {
      type: 'bubble',
      body: {
        type: 'box', layout: 'vertical', spacing: 'md',
        contents: [
          { type: 'text', text: '熊觀明', weight: 'bold', size: 'lg' },
          { type: 'text', text: '現代精油協會 創辦人｜多特瑞精油 創始人', size: 'sm', color: '#666666', wrap: true },
          { type: 'text', text: '把精油與教育相結合，推廣自主健康管理（覆蓋 30+ 國家）', size: 'sm', wrap: true }
        ]
      },
      footer: {
        type: 'box', layout: 'vertical', spacing: 'sm',
        contents: [
          { type: 'button', style: 'primary', action: { type: 'uri', label: '查看完整介紹', uri: LIFF_URL } },
          { type: 'button', style: 'secondary', action: { type: 'uri', label: '加 LINE', uri: LINE_ADD_URL || 'https://lin.ee/xxxx' } },
          { type: 'button', style: 'secondary', action: { type: 'uri', label: '撥打電話', uri: 'tel:+886915143168' } }
        ]
      }
    }
  };
}
