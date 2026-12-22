#!/usr/bin/env ruby
# Kiểm tra xác thực schema cho data/kntt_grade1_grade2.json
# Chạy: ruby scripts/validate_kntt.rb

require 'json'

path = File.expand_path('../data/kntt_grade1_grade2.json', __dir__)
data = JSON.parse(File.read(path))
errors = []

meta = data['meta'] || {}
%w[curriculum region app version].each do |k|
  errors << "Thiếu meta.#{k}" if meta[k].nil? || meta[k].to_s.strip.empty?
end

lessons = data['lessons']
errors << 'lessons phải là mảng không rỗng' unless lessons.is_a?(Array) && !lessons.empty?

seen_ids = {}
valid_subjects = %w[TiengViet Toan TNXH TiengAnh_GlobalSuccess]

(lessons || []).each_with_index do |l, li|
  id = l['id']
  errors << "Bài ##{li}: thiếu id" if id.nil? || id.to_s.strip.empty?
  errors << "Bài ##{li}: trùng id '#{id}'" if seen_ids[id]
  seen_ids[id] = true

  errors << "#{id}: grade phải là 1 hoặc 2" unless [1, 2].include?(l['grade'])
  errors << "#{id}: subject '#{l['subject']}' không hợp lệ" unless valid_subjects.include?(l['subject'])
  errors << "#{id}: thiếu title hoặc unit" if l['title'].to_s.strip.empty? || l['unit'].to_s.strip.empty?

  qs = l['questions']
  if !qs.is_a?(Array) || qs.empty?
    errors << "#{id}: questions rỗng"
    next
  end

  qs.each_with_index do |q, qi|
    type = q['type']
    errors << "#{id} Q#{qi + 1}: type '#{type}' phải là mcq hoặc fill" unless %w[mcq fill].include?(type)
    errors << "#{id} Q#{qi + 1}: thiếu prompt" if q['prompt'].to_s.strip.empty?
    errors << "#{id} Q#{qi + 1}: thiếu answer" if q['answer'].to_s.strip.empty?
    if type == 'mcq'
      opts = q['options']
      if !opts.is_a?(Array) || opts.length < 2
        errors << "#{id} Q#{qi + 1}: mcq cần ít nhất 2 options"
      elsif !opts.include?(q['answer'])
        errors << "#{id} Q#{qi + 1}: answer '#{q['answer']}' không nằm trong options #{opts.inspect}"
      end
    end
  end
end

if errors.empty?
  g1 = lessons.count { |l| l['grade'] == 1 }
  g2 = lessons.count { |l| l['grade'] == 2 }
  total_q = lessons.sum { |l| l['questions'].length }
  puts "VALID OK: #{lessons.length} lessons (Lop 1: #{g1}, Lop 2: #{g2}), #{total_q} questions, 0 errors."
  exit 0
else
  warn "VALIDATION FAILED (#{errors.length} errors):"
  errors.each { |e| warn " - #{e}" }
  exit 1
end
