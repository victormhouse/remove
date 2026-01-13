import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json(
        { error: '请提供图片' },
        { status: 400 }
      );
    }

    const apiKey = process.env.ARK_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API Key 未配置' },
        { status: 500 }
      );
    }

    // 调用 Seedream API
    const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'doubao-seedream-4-5-251128',
        prompt: '消除图片中的水印',
        size: '2K',
        watermark: false,
        image: image, // base64 编码的图片
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API 错误:', errorText);
      return NextResponse.json(
        { error: `API 调用失败: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // 返回处理后的图片 URL
    return NextResponse.json({
      success: true,
      processedImage: data.data?.[0]?.url || data.url,
      original: image,
    });

  } catch (error) {
    console.error('处理错误:', error);
    return NextResponse.json(
      { error: '处理图片时出错' },
      { status: 500 }
    );
  }
}





