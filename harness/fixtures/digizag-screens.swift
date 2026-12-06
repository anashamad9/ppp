import AppKit
import PDFKit
// The upstream proposal uses 1120 × 760 pt pages. Each 229 pt-wide device
// contains a 306 × 666 screen in its original 320 pt coordinate system.
guard CommandLine.arguments.count == 3 else {
    fatalError("Usage: swift digizag-screens.swift <proposal.pdf> <output-directory>")
}
let doc = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!
let output = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
try FileManager.default.createDirectory(at: output, withIntermediateDirectories: true)
for (key, pageIndex, x) in [("digi-home",4,52),("digi-market",4,309),("digi-offer",5,52),("digi-quick",5,309),("digi-staff",6,52),("digi-ai",7,52),("digi-settings",7,309),("digi-market-night",8,309)] {
    let page = doc.page(at: pageIndex)!.pageRef!
    let scale = 229.0/320.0
    let rect = CGRect(x: Double(x)+7*scale, y: 760-199-673*scale, width:306*scale, height:666*scale)
    let width = 1224, height = 2664
    let ctx = CGContext(data:nil,width:width,height:height,bitsPerComponent:8,bytesPerRow:width*4,space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.scaleBy(x:CGFloat(width)/rect.width,y:CGFloat(height)/rect.height)
    ctx.translateBy(x:-rect.minX,y:-rect.minY)
    ctx.drawPDFPage(page)
    let bitmap = NSBitmapImageRep(cgImage:ctx.makeImage()!)
    try bitmap.representation(using:.png,properties:[:])!.write(to:output.appendingPathComponent(key + ".png"))
}
