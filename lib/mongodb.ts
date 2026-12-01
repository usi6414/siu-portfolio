import dns from "node:dns"
import mongoose from "mongoose"


const MONGODB_URI = process.env.MONGODB_URI

type MongooseCache = {
    conn: typeof mongoose | null
    promise: Promise<typeof mongoose> | null
}

declare global {
    var mongooseCache: MongooseCache | undefined
}

const cached: MongooseCache = global.mongooseCache ?? {
    conn: null,
    promise: null
}
global.mongooseCache = cached

export async function connectDB() {
    if (!MONGODB_URI) {
        throw new Error('MONGODB_URI 환경변수가 없습니다.')
}

if(cached.conn) return cached.conn

if(!cached.promise) {
    // 공유기 DNS에 따라 Atlas 주소(mongodb+srv) 조회가 실패할 때가 있어,
    // .env.local에 MONGODB_DNS_SERVERS=8.8.8.8,1.1.1.1 처럼 적으면 그 DNS로 조회합니다. (Vercel에서는 필요 없음)
    const dnsServers = process.env.MONGODB_DNS_SERVERS?.split(",").map((s) => s.trim()).filter(Boolean)
    if (dnsServers?.length) dns.setServers(dnsServers)

    cached.promise = mongoose.connect(MONGODB_URI)

}
 try {
    cached.conn = await cached.promise 
 } catch (error) {
    cached.promise = null
    throw error
 }
 return cached.conn
}