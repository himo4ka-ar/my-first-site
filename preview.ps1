$server=[Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,5173)
$server.Start()
while($true){
 $client=$server.AcceptTcpClient()
 try{
 $client.ReceiveTimeout=2000
 $stream=$client.GetStream()
 $reader=[IO.StreamReader]::new($stream)
 $path=[uri]::UnescapeDataString(($reader.ReadLine().Split(' ')[1]).Split('?')[0])
 while($reader.ReadLine()){}
 if($path -eq '/'){$path='/index.html'}
 if($path -notmatch '^/(index\.html|style\.css|shop\.js|assets/[a-z0-9 -]+\.(svg|png))$'){ $stream.Write([Text.Encoding]::ASCII.GetBytes("HTTP/1.0 404 Not Found`r`n`r`n"),0,26);continue }
 $bytes=[IO.File]::ReadAllBytes((Join-Path $PSScriptRoot $path.Substring(1)))
 $type=@{html='text/html';css='text/css';js='text/javascript';svg='image/svg+xml';png='image/png'}[$path.Split('.')[-1]]
 $head=[Text.Encoding]::ASCII.GetBytes("HTTP/1.0 200 OK`r`nContent-Type: $type`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`n`r`n")
 $stream.Write($head,0,$head.Length)
 $stream.Write($bytes,0,$bytes.Length)
 }catch{}finally{$client.Close()}
}
