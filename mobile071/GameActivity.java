package cn.afterzero.story071;
import android.app.Activity;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.*;
import java.io.*;
public final class GameActivity extends Activity {
 private WebView view;
 private static final String START="https://offline.invalid/index.html";
 @Override public void onCreate(Bundle state){
  super.onCreate(state);getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  view=new WebView(this);view.setBackgroundColor(0xff020711);setContentView(view);
  WebSettings settings=view.getSettings();settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);settings.setAllowContentAccess(false);settings.setAllowFileAccess(false);settings.setBlockNetworkLoads(true);settings.setTextZoom(100);settings.setSupportZoom(false);
  view.setWebViewClient(new WebViewClient(){@Override public boolean shouldOverrideUrlLoading(WebView v,String url){return true;}});
  try{InputStream data=getAssets().open("index.html");ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] buf=new byte[8192];int n;while((n=data.read(buf))!=-1)out.write(buf,0,n);data.close();view.loadDataWithBaseURL(START,out.toString("UTF-8"),"text/html","UTF-8",null);}catch(IOException e){throw new IllegalStateException(e);}
 }
 public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onBackPressed(){view.loadUrl("javascript:if(typeof androidBack==='function')androidBack();void(0)");}
 @Override protected void onPause(){view.loadUrl("javascript:if(typeof mobileSuspend==='function')mobileSuspend();void(0)");view.onPause();super.onPause();}
 @Override protected void onResume(){super.onResume();view.onResume();}
 @Override protected void onDestroy(){view.destroy();super.onDestroy();}
}
