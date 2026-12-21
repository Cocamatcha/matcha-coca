#!/usr/bin/env ruby
# Local HTTP Server + Studio-Quality Neural TTS Proxy (/api/tts) for Matcha - Coca
require 'webrick'
require 'net/http'
require 'uri'
require 'digest'
require 'fileutils'

ROOT = File.expand_path(__dir__)
CACHE_DIR = File.join(ROOT, '.tts_cache')
FileUtils.mkdir_p(CACHE_DIR)

server = WEBrick::HTTPServer.new(
  Port: 8080,
  DocumentRoot: ROOT,
  AccessLog: [[$stdout, WEBrick::AccessLog::COMMON_LOG_FORMAT]]
)

server.mount_proc '/api/tts' do |req, res|
  lang = (req.query['lang'] || 'vi').to_s.downcase.start_with?('en') ? 'en' : 'vi'
  text = (req.query['text'] || '').to_s.strip[0, 220]

  if text.empty?
    res.status = 400
    res.body = 'Missing text'
    next
  end

  cache_key = Digest::SHA256.hexdigest("#{lang}:#{text}")
  cache_file = File.join(CACHE_DIR, "#{cache_key}.mp3")

  unless File.exist?(cache_file) && File.size(cache_file) > 200
    encoded = URI.encode_www_form_component(text)
    tts_url = URI("https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=#{lang}&q=#{encoded}")
    http = Net::HTTP.new(tts_url.host, tts_url.port)
    http.use_ssl = true
    http.open_timeout = 5
    http.read_timeout = 8
    request = Net::HTTP::Get.new(tts_url)
    request['User-Agent'] = 'Mozilla/5.0'
    response = http.request(request)

    if response.code.to_i == 200 && response.body && response.body.bytesize > 200
      File.binwrite(cache_file, response.body)
    else
      res.status = 502
      res.body = 'TTS upstream failed'
      next
    end
  end

  res.status = 200
  res['Content-Type'] = 'audio/mpeg'
  res['Cache-Control'] = 'public, max-age=86400'
  res.body = File.binread(cache_file)
end

trap('INT') { server.shutdown }
trap('TERM') { server.shutdown }
server.start
