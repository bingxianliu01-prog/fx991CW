import AppKit
// Render the shared vector source directly at Apple's target sizes.
let source = URL(fileURLWithPath: CommandLine.arguments[1])
let out = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
guard let image = NSImage(contentsOf: source) else { fatalError("App icon unavailable") }
func write(_ name: String, _ pixels: Int, _ desktop: Bool) throws {
    let size = CGFloat(pixels)
    let context = CGContext(data:nil, width:pixels, height:pixels, bitsPerComponent:8,
        bytesPerRow:pixels*4, space: CGColorSpace(name:CGColorSpace.sRGB)!,
        bitmapInfo:(desktop ? CGImageAlphaInfo.premultipliedLast : CGImageAlphaInfo.noneSkipLast).rawValue)!
    let graphics = NSGraphicsContext(cgContext: context, flipped:false)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = graphics
    graphics.imageInterpolation = .high
    let inset: CGFloat = desktop ? size / 11 : 0
    let rect = NSRect(x: inset, y: inset, width: size - 2*inset, height: size - 2*inset)
    if desktop {
        NSBezierPath(roundedRect: rect, xRadius: size * 0.18, yRadius: size * 0.18).addClip()
    }
    image.draw(in:rect)
    graphics.flushGraphics()
    NSGraphicsContext.restoreGraphicsState()
    let rep = NSBitmapImageRep(cgImage:context.makeImage()!)
    try rep.representation(using:.png,properties:[:])!.write(to: out.appendingPathComponent(name))
}
for side in [16,32,128,256,512] {
    try write("Calculator.iconset/icon_\(side)x\(side).png",side,true)
    try write("Calculator.iconset/icon_\(side)x\(side)@2x.png",side*2,true)
}
try write("Assets.xcassets/AppIcon.appiconset/Calculator.png",1024,false)
